Saraha App

A REST API for anonymous messaging (Saraha style): users create an account, and anyone can send them a message without signing in.

Features
Sign up with email confirmation by OTP
Login with email and password or with Google
JWT with separate secrets for users and admins, logout from one or all devices
Forgot, reset and update password
Send, list and delete messages, mark them as read or favorite
Freeze and restore accounts, hard delete by admin
Image upload to local storage or Cloudinary
Tech Stack

Node.js, Express 5, MongoDB (Mongoose), Joi, Argon2, JSON Web Token, Multer, Cloudinary, Nodemailer

Getting Started

Requirements: Node.js 20.19 or later and a MongoDB database.

bash
npm install

Create config/dev.env (development) or config/prod.env (production), then run:

bash
# Linux / macOS
NODE_ENV=development npm run dev

# Windows PowerShell
$env:NODE_ENV="development"; npm run dev

NODE_ENV must be set in the terminal, because the app reads it before loading the env file. If it is not set, prod.env is loaded.

The server listens on port 3000 if port is not set.

Environment Variables
env
port=3000
db_uri=mongodb://127.0.0.1:27017/saraha

SALT_ROUND=12
# 64 hex characters (32 bytes)
ENC_KEY=

ACCESS_TOKEN_USER_SECRET=
REFRESH_TOKEN_USER_SECRET=
ACCESS_TOKEN_ADMIN_SECRET=
REFRESH_TOKEN_ADMIN_SECRET=

# in seconds
ACCESS_TOKEN_USER_EXPIRE_IN=3600
REFRESH_TOKEN_USER_EXPIRE_IN=604800
ACCESS_TOKEN_ADMIN_EXPIRE_IN=3600
REFRESH_TOKEN_ADMIN_EXPIRE_IN=604800

# Google OAuth client ID
client_id=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Gmail address and app password
USER_EMAIL=
USER_PASS=

Generate ENC_KEY with:

bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Authentication

Send the token in this header:

Authorization: USER <accessToken>
Authorization: ADMIN <accessToken>
API Endpoints
Auth: /api/v1/auth
Method	Path	Auth	Body
POST	/signup	No	username, email, password, confirmPassword, phone
PATCH	/confirm-email	No	email, otp
PATCH	/resend-confirm-email	No	email
POST	/login	No	email, password
POST	/social-login	No	idToken
POST	/refresh-token	Yes	
POST	/logout	Yes	flag: logout or logoutFromAll
PATCH	/forgetpassword	No	email
PATCH	/resetpassword	No	email, otp, newPassword, confirmPassword
PATCH	/updatepassword	Yes	oldPassword, newPassword, confirmNewPassword
PATCH	/freeze-account or /:userId/freeze-account	Yes	
PATCH	/restore-account or /:userId/restore-account	Yes	
PATCH	/:userId/hard-delete-account	Admin	

Signup rules:

username must be a first and last name separated by a space, 25 characters at most.
password accepts letters and numbers only.
phone must be an Egyptian mobile number.
Messages: /api/v1/message
Method	Path	Auth	Description
POST	/send-message/:receiverId	No	Send a message, content is 1 to 500 characters
GET	/?page=1&limit=10	Yes	Inbox
GET	/:messageId	Yes	Single message
PATCH	/:messageId/read	Yes	Toggle read
PATCH	/:messageId/favorites	Yes	Toggle favorite
DELETE	/:messageId/delete	Yes	Delete message
Users: /api/v1/user
Method	Path	Auth	Description
GET	/profile	Yes	Your profile
GET	/:userId	No	Public profile
PATCH	/upload-file	Yes	Local image upload (form-data, field attachments)
PATCH	/updateProfilePic	Yes	Profile picture on Cloudinary (field attachments)
Project Structure
├── main.js
├── config/
└── src/
    ├── app.controller.js
    ├── Database/       # connection, models, repository
    ├── middleware/     # authentication, validation
    ├── Module/         # auth, message, user
    └── utils/          # token, security, email, multer, cloudinary
Postman

Import saraha-app-c-46.postman_collection.json into Postman to try the API.

Deployment (Vercel)

The project includes vercel.json. Add the environment variables in the Vercel project settings. Local uploads are not suitable there because files are not persisted.

Known Issues
Signup, freeze, restore and profile responses return sensitive data such as the password hash, and signup also returns the confirmation OTP.
Logout from a single device does not stay in effect.
/refresh-token expects an access token instead of a refresh token.
Google login fails for returning users.
Signup without phone causes a server error.
The Cloudinary profile picture upload needs to use uploadToCloudinary.
