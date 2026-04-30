import { Injectable, Logger } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private s3Client: S3Client | null = null;
  private readonly bucketName = process.env.AWS_S3_BUCKET_NAME || 'checkin-images-bucket';
  private readonly useLocal = process.env.USE_LOCAL_STORAGE === 'true';
  private readonly localUploadPath = path.join(process.cwd(), 'uploads');

  constructor() {
    if (this.useLocal) {
      this.logger.log('Sử dụng Local Storage cho ảnh chấm công.');
      if (!fs.existsSync(this.localUploadPath)) {
        fs.mkdirSync(this.localUploadPath, { recursive: true });
      }
    } else {
      const region = process.env.AWS_REGION || 'ap-southeast-1';
      this.logger.log(`Khởi tạo S3 Client (Region: ${region}).`);
      // Nếu chạy trên EC2 có IAM Role, không cần truyền credentials
      // Nếu test local với S3, cần truyền accessKeyId và secretAccessKey qua env
      this.s3Client = new S3Client({
        region,
        ...(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
          ? {
              credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
              },
            }
          : {}),
      });
    }
  }

  /**
   * Upload ảnh chấm công lên Storage
   * Áp dụng NFR Design: Fallback (Không retry, lỗi trả về null)
   */
  async uploadPhoto(file: Express.Multer.File, userId: string, type: string): Promise<string | null> {
    try {
      const ext = path.extname(file.originalname) || '.webp';
      const fileName = `${userId}_${type}_${uuidv4()}${ext}`;

      if (this.useLocal) {
        const filePath = path.join(this.localUploadPath, fileName);
        fs.writeFileSync(filePath, file.buffer);
        this.logger.log(`Đã lưu ảnh local: ${filePath}`);
        // Chú ý: Cần cấu hình ServeStaticModule ở AppModule để route này có thể truy cập được
        return `/uploads/${fileName}`;
      } else if (this.s3Client) {
        const command = new PutObjectCommand({
          Bucket: this.bucketName,
          Key: fileName,
          Body: file.buffer,
          ContentType: file.mimetype,
          // ACL: 'public-read', // S3 bucket policy might handle this directly
        });

        await this.s3Client.send(command);
        this.logger.log(`Đã lưu ảnh lên S3: ${fileName}`);
        
        // Trả về public URL
        const region = await this.s3Client.config.region();
        return `https://${this.bucketName}.s3.${region}.amazonaws.com/${fileName}`;
      }
      return null;
    } catch (error) {
      this.logger.error('Lỗi khi upload ảnh. Kích hoạt Fallback.', error);
      // Áp dụng Mẫu kiến trúc Fallback: Bỏ qua ảnh nếu Storage lỗi
      return null;
    }
  }
}
