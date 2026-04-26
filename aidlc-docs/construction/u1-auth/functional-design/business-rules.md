# Business Rules - U1 Auth

## BR-1 Login Identifier Rule

- loginId co the la username hoac phone.
- He thong phai chuan hoa input truoc khi truy van.

## BR-2 Credential Validation Rule

- Password phai duoc so sanh bang ham verify hash.
- Khong bao gio so sanh plain-text voi plain-text persistence.

## BR-3 Error Message Safety Rule

- Loi xac thuc khong tiet lo username/phone ton tai hay khong.
- Message thong nhat cho sai thong tin dang nhap.

## BR-4 Token Issuance Rule

- Login thanh cong phai tra ve access token va refresh token.
- Access token TTL ngan hon refresh token TTL.

## BR-5 Password Change Rule

- currentPassword phai dung moi duoc doi mat khau.
- newPassword phai dat policy toi thieu (length + complexity baseline).
- newPassword khong duoc trung voi currentPassword.

## BR-6 Refresh Token Rule

- Refresh token het han/khong hop le phai bi tu choi.
- Token rotation phai cap cap token moi va vo hieu hoa token cu.

## BR-7 Logout Rule

- Logout phai vo hieu hoa refresh token hien tai.
- Access token con han duoc phep het han tu nhien theo TTL.

## BR-8 Role Propagation Rule

- Token payload phai chua role de phuc vu authorization downstream.
