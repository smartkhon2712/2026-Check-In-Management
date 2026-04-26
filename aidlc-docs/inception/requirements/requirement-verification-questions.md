# Requirements Verification Questions

Vui long tra loi tat ca cau hoi bang cach dien chu cai vao dong [Answer]:

## Question 1

Pham vi implement dot nay la gi?

A) Implement day du MVP gom frontend + backend + database
B) Implement backend API + database truoc, frontend sau
C) Implement frontend mock + backend core auth/attendance
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2

Quy tac cham cong theo ngay mong muon nhu the nao?

A) Moi ngay moi nhan vien chi co 1 cap checkin/checkout
B) Cho phep nhieu lan checkin/checkout trong 1 ngay (ca/kip)
C) Chi checkin (khong bat buoc checkout)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3

Rang buoc vi tri GPS cho checkin/checkout can muc nao?

A) Bat buoc trong ban kinh geofence (nhap toa do van phong + radius)
B) Chi luu GPS, khong chan theo geofence
C) Geofence chi canh bao, khong chan thao tac
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4

Anh evidence cho checkin/checkout duoc yeu cau nhu the nao?

A) Bat buoc cho ca checkin va checkout
B) Bat buoc checkin, checkout tuy chon
C) Khong bat buoc, chi upload neu can
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 5

Xu ly truong hop quen checkout va chinh sua boi admin nhu the nao?

A) Admin duoc sua checkin/checkout khong gioi han
B) Admin duoc sua nhung phai luu audit trail
C) Khong cho sua du lieu cham cong sau khi tao
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6

Yeu cau timezone va format ngay gio?

A) Co dinh Asia/Ho_Chi_Minh cho toan he thong
B) Luu UTC trong DB, hien thi theo timezone nguoi dung
C) Luu local time, khong can convert
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 7

Yeu cau xac thuc va quan ly session?

A) JWT access + refresh token (theo steering)
B) JWT access token only
C) Session cookie server-side
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 8

Muc tieu phi chuc nang cho hieu nang MVP?

A) <= 200 nguoi dung dong thoi, uu tien on dinh
B) <= 1000 nguoi dung dong thoi, can toi uu ngay tu dau
C) Chua dat KPI hieu nang cu the, lam dung chuc nang truoc
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 9

Chinh sach luu tru va bao mat anh evidence?

A) Luu local khi dev, S3 khi production, private bucket + signed URL
B) Luu local cho ca dev/prod trong giai doan MVP
C) Luu S3 ngay tu dau cho moi moi truong
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 10

Do uu tien test trong dot implement nay?

A) Unit + integration test cho backend core, smoke test frontend
B) Chi unit test core logic backend
C) Lam nhanh khong viet test, bo sung sau
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 11

Question: Security Extensions
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 12

Question: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
B) Partial — enforce PBT rules only for pure functions and serialization round-trips (suitable for projects with limited algorithmic complexity)
C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers with no significant business logic)
X) Other (please describe after [Answer]: tag below)

[Answer]: C
