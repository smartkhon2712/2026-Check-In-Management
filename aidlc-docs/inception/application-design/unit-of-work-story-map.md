# Unit of Work Story Map

## Mapping Rules

- Each story has one primary owning unit.
- Supporting dependencies are listed where relevant.

## U1 Auth

- E1-S1 Dang nhap bang username + mat khau
- E1-S2 Dang nhap bang so dien thoai + mat khau
- E1-E1 Loi dang nhap do thieu thong tin bat buoc
- E1-S3 Doi mat khau sau dang nhap
- Supporting dependency: none (foundation unit for identity and admin access control)

## U2 Users

- A1-S1 Tao tai khoan nhan vien
- A1-S2 Cap nhat thong tin tai khoan
- A1-S3 Xoa tai khoan nhan vien
- A1-S4 Reset mat khau nhan vien
- A1-E1 Loi trung username khi tao moi
- Supporting dependency: U1 for admin role/permission enforcement and bootstrap admin account

## U3 Attendance Checkin/Checkout

- E2-S1 Checkin voi GPS va anh bat buoc
- E2-S2 Checkout voi GPS va anh bat buoc
- E2-S3 Ho tro nhieu phien checkin/checkout trong ngay
- E2-E1 Loi khi GPS khong lay duoc
- E2-E2 Loi khi upload anh that bai

## U4 Attendance History

- E3-S1 Xem lich su cham cong theo danh sach
- E3-S2 Loc lich su theo ngay
- E3-E1 Empty state khi khong co du lieu

## U5 Admin Attendance

- A2-S1 Xem danh sach cham cong toan bo nhan vien
- A2-S2 Loc theo nhan vien va khoang ngay
- A2-S3 Xem anh evidence checkin/checkout
- A2-S4 Chinh sua gio checkin/checkout
- A2-E1 Loi cap nhat du lieu khong hop le
- A3-S1 Future-ready auditability story (Could)

## Coverage Check

- Total mapped stories: 20
- Unmapped stories: 0
- Overlap requiring coordination:
  - U3/U4/U5 share attendance data contracts
  - U1 guards all protected operations in U2-U5
