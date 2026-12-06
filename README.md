# Job Portal API

A RESTful API that allows candidates to register, log in, upload resumes, browse jobs, apply for jobs and view their submitted applications.

## Tech Stack

- Node.js
- Express.js
- MongoDB and Mongoose
- JWT
- bcryptjs
- Multer

## Installation and Setup

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

4. Configure MongoDB Atlas credentials and network access.
5. Add sample jobs using `npm run seed`.
6. Start the server using `npm run dev`.

The server runs at http://localhost:5000.

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | /api/health | Server status | No |
| POST | /api/auth/register | Register user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/auth/me | Get profile | Yes |
| GET | /api/jobs | Get all jobs | No |
| GET | /api/jobs/:id | Get job details | No |
| POST | /api/resumes | Upload resume | Yes |
| GET | /api/resumes/:id/download | Download resume | Yes |
| POST | /api/applications | Apply for job | Yes |
| GET | /api/applications | View applications | Yes |

## Sample Requests and Responses

### Register User

Request:
```json
{
    "name": "Demo User",
    "email": "demo@example.com",
    "password": "Demo@12345"
}
```

Response (201):
```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "id": "userId",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

### Login User

Request:
```json
{
    "email": "demo@example.com",
    "password": "Demo@12345"
}
```

Response (200, simplified):
```json
{
    "success": true,
    "message": "Login successful",
    "token": "JWT_TOKEN"
}
```

### Upload Resume

Use form-data with the key `resume` and select a PDF file.

Only PDF files up to 2 MB are supported.

Response (201, simplified):
```json
{
    "success": true,
    "message": "Resume uploaded successfully",
    "data": {
        "resumeId": "resumeId"
    }
}
```

### Apply for Job

Request:
```json
{
    "jobId": "jobId",
    "resumeId": "resumeId"
}
```

Response (201, simplified):
```json
{
    "success": true,
    "message": "Application submitted successfully",
    "data": {
        "applicationId": "applicationId",
        "status": "Applied"
    }
}
```

### View Applications

Response (200, simplified):
```json
{
    "success": true,
    "count": 1,
    "data": [
        {
            "jobId": {
                "title": "Node.js Developer"
            },
            "status": "Applied"
        }
    ]
}
```

## Authentication

Protected routes require a JWT token in the Authorization header.

Authorization: Bearer YOUR_JWT_TOKEN

## Postman Testing

The Postman collection is available in the `postman` folder.

Import the collection into Postman and use the deployed
API URL as the baseUrl variable.

Register a new user, log in, select a sample PDF for
resume upload and test the remaining endpoints.

## Deployment

Platform: Render

Live API URL: job-portal-clpi.vercel.app
Health Check: job-portal-clpi.vercel.app/api/health