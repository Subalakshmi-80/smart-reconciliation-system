###  Smart Reconciliation & Audit System  

This is a full-stack web application built using React for the frontend and Node.js with Express for the backend. The application provides REST APIs with JWT-based authentication and MongoDB for data storage.

The project is structured to maintain a clear separation between client and server for better scalability and maintainability.

## Architecture

The system follows a three-tier architecture:

Frontend (React)
↓
Backend (Node.js + Express)
↓
Database (MongoDB)

### Frontend

* Built using React
* Handles UI rendering and API communication
* Uses Axios for HTTP requests
* Environment-based API configuration

### Backend

* Built with Express
* REST API structure
* JWT authentication
* Middleware for protected routes
* Environment variable configuration
* Centralized error handling

### Database

* MongoDB database
* Mongoose for schema modeling
* Stores user and application data


## Assumptions

* Node.js (v18+) is installed
* MongoDB connection string is provided in `.env`
* Frontend and backend run on separate ports locally
* Environment variables are configured correctly
* CORS is enabled for frontend-backend communication


## Trade-offs

* JWT authentication is stateless but requires proper token management.
* MongoDB provides flexible schema but does not enforce relational constraints.
* REST architecture keeps implementation simple but does not support real-time updates.
* Separate deployment increases configuration effort but improves scalability.


## Limitations

* No rate limiting implemented
* No automated testing included
* Basic validation only
* No caching mechanism

## Folder Structure


root/
 ├── frontend/                 # React frontend
 ├── backend/                 # Express backend
 ├── postman_collection.json  # Postman API collection
 ├── sample-data/            # Sample input files
 └── README.md


## Setup Instructions

### 1. Clone the Repository


git clone  https://github.com/Subalakshmi-80/smart-reconciliation-system.git
cd projectname


### 2. Backend Setup


cd server
npm install
npm run dev


Create a `.env` file inside the server folder:


MONGO_URI=mongodb://127.0.0.1:27017/reconciliation_db
JWT_SECRET=mysupersecretkey


### 3. Frontend Setup


cd client
npm install
npm run dev


## API Documentation

A complete API documentation file is included in the root folder:

postman-collection.json


This file is a Postman collection containing:

* All available endpoints
* HTTP methods
* Sample request bodies
* Authentication headers
* Example responses

### To Use the API Collection:

1. Open Postman
2. Click Import
3. Select `postman_collection.json`
4. Start testing endpoints

Base URL (Local):

http://localhost:5000/api


Protected routes require:

Authorization: Bearer <token>


## Sample Input Files

/sample-data



