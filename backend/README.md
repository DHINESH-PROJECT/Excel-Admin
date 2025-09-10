# Excel Analytics Platform - Admin Dashboard Backend

A comprehensive Node.js/Express.js backend API for managing an Excel Analytics Platform with admin dashboard functionality.

## Features

- **JWT Authentication** with role-based access control (user, admin, superadmin)
- **User Management** - Promote/demote users, view all users
- **File Upload & Approval Queue** - Handle Excel/CSV file uploads with approval workflow
- **Admin Promotion Requests** - Handle requests for admin privileges
- **Dashboard Statistics** - Real-time stats for users, files, and requests
- **Real-time Updates** - Socket.IO integration for live updates

## Tech Stack

- Node.js & Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Multer for file uploads
- Socket.IO for real-time updates
- Cloudinary for file storage (optional)

## Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create a `.env` file with the following variables:
   \`\`\`
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/excel-analytics
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   
   # Optional Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   \`\`\`

4. Create uploads directory:
   \`\`\`bash
   mkdir uploads
   \`\`\`

5. Start the server:
   \`\`\`bash
   npm run dev
   \`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Admin Routes
- `GET /api/admin/users` - Get all users (Admin+)
- `POST /api/admin/promote/:userId` - Promote user to admin (SuperAdmin)
- `POST /api/admin/demote/:userId` - Demote admin to user (SuperAdmin)
- `GET /api/admin/dashboard-stats` - Get dashboard statistics (Admin+)

### File Management
- `POST /api/upload` - Upload file (Authenticated)
- `GET /api/admin/files/pending` - Get pending files (Admin+)
- `POST /api/admin/files/approve/:fileId` - Approve file (Admin+)
- `POST /api/admin/files/reject/:fileId` - Reject file (Admin+)

### Promotion Requests
- `GET /api/admin/promotion-requests` - Get pending requests (Admin+)
- `POST /api/admin/promotion-requests/approve/:requestId` - Approve request (SuperAdmin)

## User Roles

- **user** - Can upload files and request admin privileges
- **admin** - Can approve/reject files, view dashboard stats, manage promotion requests
- **superadmin** - Full access including user promotion/demotion

## Real-time Events

The backend emits the following Socket.IO events:
- `fileUploaded` - When a new file is uploaded
- `fileApproved` - When a file is approved
- `fileRejected` - When a file is rejected
- `userPromoted` - When a user is promoted
- `userDemoted` - When a user is demoted
- `promotionRequestApproved` - When a promotion request is approved

## File Upload

Supports Excel (.xlsx, .xls) and CSV files up to 10MB. Files are stored locally in the `uploads/` directory or optionally uploaded to Cloudinary.

## Development

Run in development mode with auto-restart:
\`\`\`bash
npm run dev
\`\`\`

## Production

Start the production server:
\`\`\`bash
npm start
