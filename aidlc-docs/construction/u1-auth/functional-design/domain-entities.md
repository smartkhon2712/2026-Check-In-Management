# Domain Entities - U1 Auth

## Entities

## UserAccount

- Purpose: Dai dien tai khoan xac thuc cua nguoi dung.
- Attributes:
  - id: string
  - username: string (unique)
  - phone: string
  - passwordHash: string
  - role: admin | employee
  - status: active | locked (future-ready)
- Invariants:
  - It nhat mot login identifier hop le (username hoac phone) phai ton tai.
  - passwordHash khong duoc rong.

## AuthSession

- Purpose: Dai dien trang thai phien dang nhap logic cua user.
- Attributes:
  - userId: string
  - issuedAt: datetime
  - accessTokenExpiry: datetime
  - refreshTokenExpiry: datetime
  - refreshTokenId: string
- Invariants:
  - accessTokenExpiry < refreshTokenExpiry
  - refreshTokenId phai la duy nhat trong vong doi token

## PasswordCredential (Value Object)

- Purpose: Bieu dien cap mat khau cu/moi trong doi mat khau.
- Attributes:
  - currentPassword: string
  - newPassword: string
- Invariants:
  - newPassword phai dat policy toi thieu (do dai, khong trung current)

## LoginIdentifier (Value Object)

- Purpose: Chuan hoa loginId dung cho username hoac phone.
- Attributes:
  - type: username | phone
  - value: string
- Invariants:
  - value phai hop le theo type sau khi normalize.
