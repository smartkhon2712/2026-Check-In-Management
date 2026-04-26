# User Stories

Quy uoc:

- Uu tien: Must/Should/Could
- Dinh dang chap nhan: Given-When-Then
- Cau truc: Journey-based, fine-grained
- Tach rieng story loi/ngoai le theo yeu cau

## Epic E1 - Dang nhap va phien dang nhap (Employee Journey)

### E1-S1 (Must) Dang nhap bang username + mat khau

- Persona: Employee
- User Story:
  - As an Employee, I want to login with username and password so that I can access attendance features.
- Acceptance Criteria (Given-When-Then):
  - Given tai khoan hop le, when nhap username + password dung, then he thong tra access token va refresh token.
  - Given mat khau sai, when gui yeu cau dang nhap, then he thong tu choi va hien thong bao loi xac thuc.

### E1-S2 (Must) Dang nhap bang so dien thoai + mat khau

- Persona: Employee
- User Story:
  - As an Employee, I want to login with phone number and password so that I can sign in without remembering username.
- Acceptance Criteria (Given-When-Then):
  - Given so dien thoai da dang ky, when nhap so dien thoai + mat khau dung, then dang nhap thanh cong va nhan token.
  - Given so dien thoai khong ton tai, when gui dang nhap, then he thong tra loi that bai voi thong diep phu hop.

### E1-E1 (Must) Loi dang nhap do thieu thong tin bat buoc

- Persona: Employee
- User Story:
  - As an Employee, I want clear validation errors so that I can correct input quickly.
- Acceptance Criteria (Given-When-Then):
  - Given bo trong loginId hoac password, when bam dang nhap, then he thong tra loi loi validation ro rang.

### E1-S3 (Should) Doi mat khau sau dang nhap

- Persona: Employee
- User Story:
  - As an Employee, I want to change my password so that my account stays secure.
- Acceptance Criteria (Given-When-Then):
  - Given token hop le va mat khau cu dung, when gui yeu cau doi mat khau moi hop le, then mat khau duoc cap nhat.
  - Given mat khau cu sai, when gui yeu cau, then he thong tu choi thay doi.

## Epic E2 - Checkin/Checkout nhieu phien trong ngay

### E2-S1 (Must) Checkin voi GPS va anh bang chung bat buoc

- Persona: Employee
- User Story:
  - As an Employee, I want to check in with location and photo evidence so that attendance is verifiable.
- Acceptance Criteria (Given-When-Then):
  - Given da dang nhap va cho phep GPS/camera, when thuc hien checkin voi anh hop le, then he thong luu thoi gian, lat/lng, image cho checkin.
  - Given thieu anh checkin, when gui yeu cau, then he thong tu choi checkin.

### E2-S2 (Must) Checkout voi GPS va anh bang chung bat buoc

- Persona: Employee
- User Story:
  - As an Employee, I want to check out with location and photo evidence so that my session is complete.
- Acceptance Criteria (Given-When-Then):
  - Given co phien dang mo, when thuc hien checkout voi anh hop le, then he thong luu thoi gian, lat/lng, image cho checkout.
  - Given thieu anh checkout, when gui yeu cau, then he thong tu choi checkout.

### E2-S3 (Must) Ho tro nhieu phien checkin/checkout trong cung ngay

- Persona: Employee
- User Story:
  - As an Employee, I want multiple attendance sessions per day so that shift-based work is recorded correctly.
- Acceptance Criteria (Given-When-Then):
  - Given da co it nhat 1 phien da dong trong ngay, when checkin lan tiep theo, then he thong cho phep tao phien moi.
  - Given phien truoc chua checkout, when checkin tiep, then he thong xu ly theo quy tac nhat quan (tu choi hoac huong dan checkout phien dang mo).

### E2-E1 (Must) Loi khi GPS khong lay duoc

- Persona: Employee
- User Story:
  - As an Employee, I want meaningful errors when GPS fails so that I know how to retry.
- Acceptance Criteria (Given-When-Then):
  - Given thiet bi khong cap quyen vi tri hoac khong lay duoc toa do, when checkin/checkout, then he thong tu choi va thong bao cach khac phuc.

### E2-E2 (Must) Loi khi upload anh that bai

- Persona: Employee
- User Story:
  - As an Employee, I want upload failure feedback so that I can retry without confusion.
- Acceptance Criteria (Given-When-Then):
  - Given mang khong on dinh hoac file khong hop le, when upload anh, then he thong thong bao loi va khong tao ban ghi cham cong khong day du.

## Epic E3 - Lich su cham cong ca nhan

### E3-S1 (Must) Xem lich su cham cong theo danh sach

- Persona: Employee
- User Story:
  - As an Employee, I want to view my attendance history so that I can verify my records.
- Acceptance Criteria (Given-When-Then):
  - Given da dang nhap, when truy cap lich su, then he thong hien thi danh sach ban ghi checkin/checkout cua chinh toi.

### E3-S2 (Must) Loc lich su theo ngay

- Persona: Employee
- User Story:
  - As an Employee, I want to filter attendance by date so that I can quickly find records.
- Acceptance Criteria (Given-When-Then):
  - Given co tham so ngay, when loc du lieu, then he thong tra ve cac ban ghi khop ngay duoc chon.

### E3-E1 (Should) Loi khi khong co du lieu

- Persona: Employee
- User Story:
  - As an Employee, I want an empty-state message so that I understand there are no records.
- Acceptance Criteria (Given-When-Then):
  - Given khoang loc khong co ban ghi, when xem lich su, then he thong hien thi trang thai trong thay vi loi he thong.

## Epic A1 - Quan ly tai khoan nhan vien (Admin Journey)

### A1-S1 (Must) Tao tai khoan nhan vien

- Persona: Admin
- User Story:
  - As an Admin, I want to create employee accounts so that new employees can use the system.
- Acceptance Criteria (Given-When-Then):
  - Given thong tin hop le va username chua ton tai, when tao moi, then tai khoan duoc luu thanh cong voi role employee.

### A1-S2 (Must) Cap nhat thong tin tai khoan

- Persona: Admin
- User Story:
  - As an Admin, I want to update employee account details so that user information stays accurate.
- Acceptance Criteria (Given-When-Then):
  - Given tai khoan ton tai, when cap nhat thong tin hop le, then he thong luu thay doi thanh cong.

### A1-S3 (Must) Xoa tai khoan nhan vien

- Persona: Admin
- User Story:
  - As an Admin, I want to delete employee accounts so that inactive users are removed.
- Acceptance Criteria (Given-When-Then):
  - Given tai khoan ton tai, when xoa tai khoan, then tai khoan duoc xoa theo chinh sach he thong.

### A1-S4 (Must) Reset mat khau nhan vien

- Persona: Admin
- User Story:
  - As an Admin, I want to reset employee passwords so that account access can be recovered.
- Acceptance Criteria (Given-When-Then):
  - Given tai khoan ton tai, when thuc hien reset, then mat khau moi duoc cap nhat theo quy tac bao mat co ban.

### A1-E1 (Must) Loi trung username khi tao moi

- Persona: Admin
- User Story:
  - As an Admin, I want duplicate username prevention so that account identities remain unique.
- Acceptance Criteria (Given-When-Then):
  - Given username da ton tai, when tao tai khoan, then he thong tu choi va tra thong diep trung lap.

## Epic A2 - Quan ly cham cong toan he thong (Admin Journey)

### A2-S1 (Must) Xem danh sach cham cong toan bo nhan vien

- Persona: Admin
- User Story:
  - As an Admin, I want to view all attendance records so that I can monitor workforce attendance.
- Acceptance Criteria (Given-When-Then):
  - Given da dang nhap voi role admin, when truy cap man hinh quan ly cham cong, then he thong hien thi danh sach toan bo ban ghi.

### A2-S2 (Must) Loc theo nhan vien va khoang ngay

- Persona: Admin
- User Story:
  - As an Admin, I want to filter records by employee and date range so that I can find records quickly.
- Acceptance Criteria (Given-When-Then):
  - Given tham so employeeId/fromDate/toDate hop le, when thuc hien loc, then he thong tra ve tap ban ghi dung dieu kien.

### A2-S3 (Must) Xem anh evidence cua checkin/checkout

- Persona: Admin
- User Story:
  - As an Admin, I want to view attendance evidence images so that records can be verified.
- Acceptance Criteria (Given-When-Then):
  - Given ban ghi co image URL, when mo chi tiet, then he thong hien thi duoc anh checkin/checkout.

### A2-S4 (Must) Chinh sua gio checkin/checkout

- Persona: Admin
- User Story:
  - As an Admin, I want to edit attendance timestamps so that operational issues can be corrected.
- Acceptance Criteria (Given-When-Then):
  - Given ban ghi ton tai, when cap nhat checkin_time hoac checkout_time hop le, then he thong luu cap nhat thanh cong.

### A2-E1 (Must) Loi cap nhat du lieu khong hop le

- Persona: Admin
- User Story:
  - As an Admin, I want validation errors when editing invalid attendance data so that data integrity is preserved.
- Acceptance Criteria (Given-When-Then):
  - Given checkout_time nho hon checkin_time hoac du lieu sai dinh dang, when luu chinh sua, then he thong tu choi va tra loi loi validation.

## Epic A3 - Future-ready Story (non-MVP mandatory)

### A3-S1 (Could) Nhat ky audit cho thao tac sua cham cong

- Persona: Admin
- User Story:
  - As an Admin, I want attendance edit actions to be audited so that changes are traceable.
- Acceptance Criteria (Given-When-Then):
  - Given admin cap nhat ban ghi cham cong, when thao tac thanh cong, then he thong tao ban ghi audit gom nguoi sua, thoi diem sua, truoc/sau thay doi.
  - Given truy van lich su audit, when loc theo ban ghi cham cong, then he thong hien thi day du timeline thay doi.

## Kiem tra INVEST (tong quan)

- Independent: Da tach theo dong hanh vi nho, co the trien khai tang dan.
- Negotiable: Muc uu tien va pham vi co the dieu chinh theo sprint.
- Valuable: Moi story mang gia tri truc tiep cho Employee/Admin.
- Estimable: Story nho, acceptance criteria ro rang.
- Small: Theo huong fine-grained, tranh story qua lon.
- Testable: Moi story co Given-When-Then de test ro rang.
