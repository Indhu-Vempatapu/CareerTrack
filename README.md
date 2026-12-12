# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps users organize and track their job applications in one place. Users can add applications, update their details and statuses, search and filter records, and monitor their job search progress through a dashboard.

## Features

- **Dashboard:** View total applications and status-wise statistics.
- **Add Applications:** Record company name, job role, location, job type, applied date, job link, status, and notes.
- **View Applications:** Display saved job applications.
- **Update Applications:** Edit application details and update their status.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search and Filter:** Find applications using search and status filters.
- **Data Persistence:** Store application records in MongoDB.
- **Form Validation:** Validate required fields, URLs, and allowed status values.
- **Responsive Interface:** Adapt the interface to different screen sizes.

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub
- MongoDB Atlas
- CodeZero

## Application Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### Applications
![CareerTrack Applications](screenshots/applications.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

## Project Structure

```text
CareerTrack/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   └── add-application.png
│
├── postman/
│   └── CareerTrack APIs.postman_collection.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Indhu-Vempatapu/CareerTrack.git
cd CareerTrack
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder using `.env.example` as a reference.

Add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not share or commit your `.env` file.

Start the backend server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## API Documentation

Base URL:

`http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend server status |
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications/:id` | Retrieve an application by ID |
| POST | `/api/applications` | Create a new application |
| PUT | `/api/applications/:id` | Update an existing application |
| DELETE | `/api/applications/:id` | Delete an application |

### Application Fields

| Field | Description |
|---|---|
| companyName | Company name (required) |
| jobRole | Job position (required) |
| location | Job location |
| jobType | Full-time, Internship, Part-time, or Contract |
| appliedDate | Date of application |
| jobLink | Job posting URL (HTTP/HTTPS) |
| status | Current application status |
| notes | Additional information |

Supported application statuses:

- Applied
- Assessment
- Interview
- Selected
- Rejected
- Withdrawn

### API Validation and Error Handling

- Required fields are validated using Mongoose schema validation.
- String fields are trimmed.
- Status values are restricted to the supported enum values.
- Job URLs are validated to accept HTTP and HTTPS protocols.
- Update operations use Mongoose validators.
- Invalid application IDs return `400 Bad Request`.
- Validation errors return `400 Bad Request`.
- Applications that do not exist return `404 Not Found`.

## Testing with Postman

A Postman collection is included in the `postman` folder.

To test the APIs:

1. Open Postman.
2. Click **Import**.
3. Select `postman/CareerTrack APIs.postman_collection.json`.
4. Start the backend server.
5. Run the saved requests to test the API endpoints.

The collection contains the saved API requests used during backend testing.

## Testing Performed

The following workflows were tested:

- Creating, retrieving, updating, and deleting applications.
- Searching and filtering applications.
- Checking dashboard statistics after application changes.
- Verifying that data persists after refreshing the application.
- Testing required-field validation.
- Testing invalid status values and URLs.
- Testing malformed IDs and applications that do not exist.
- Checking API response status codes.

## CodeZero Usage

CodeZero was used as a development assistance tool to review the project and understand implementation workflows.

### Example 1: Repository Analysis

- **Task:** Asked CodeZero to analyze the CareerTrack repository without modifying files.
- **Purpose:** Understand the project structure and identify the technologies and dependencies used.
- **Result:** It inspected the available repository files and reported the frontend technologies and project configuration.
- **Verification:** Reviewed the findings against the actual project files.
- **Changes:** No files were modified.

### Example 2: Backend Setup Guidance

- **Task:** Asked CodeZero for a beginner-friendly backend setup plan.
- **Purpose:** Understand the backend structure and the steps required to configure and run the server.
- **Result:** Received a backend setup explanation and guidance on the project layout.
- **Verification:** Compared the suggested structure with the existing backend implementation.
- **Changes:** No files were modified.

### Example 3: Backend Validation and Error-Handling Review

- **Task:** Asked CodeZero to review backend validation and error handling without modifying files.
- **Files reviewed:** `backend/src/models/Application.js` and `backend/src/controllers/applicationController.js`.
- **Purpose:** Understand required-field validation, invalid IDs, URL validation, status validation, and HTTP error responses.
- **Result:** Identified the validation rules and the corresponding `400 Bad Request` and `404 Not Found` responses.
- **Verification:** Compared the findings with the backend implementation and previously tested API responses.
- **Changes:** No files were modified.

## Limitations

- The current version is designed as a single-user demonstration application and does not include authentication or user-specific data separation.
- Application statuses are updated manually.
- Email notifications and application reminders are not implemented.
- Interview scheduling and calendar integration are not included.

## Future Improvements

- User authentication and individual application tracking.
- Interview scheduling and reminders.
- Email notifications for important application updates.
- Advanced analytics and job search insights.
- Deployment for public access.

## Author

**Indhu Vempatapu**

GitHub: [Indhu-Vempatapu](https://github.com/Indhu-Vempatapu)

Project Repository: [CareerTrack](https://github.com/Indhu-Vempatapu/CareerTrack)