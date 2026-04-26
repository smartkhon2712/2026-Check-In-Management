import { Module } from "@nestjs/common";
import { AuthModule } from "./u1-auth/auth.module";

@Module({
  imports: [AuthModule],
})
export class AppModule {}
