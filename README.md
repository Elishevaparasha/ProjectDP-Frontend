# ProjectDP Frontend - Angular

Angular frontend for the In-Memory Database Design Patterns project.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Application
```bash
npm start
```

The app will run on `http://localhost:4200`

## Backend API Required

This frontend expects a C# Web API running on `http://localhost:5000/api`

### Required API Endpoints:

- `POST /api/tables` - Create table
- `GET /api/tables` - Get all tables
- `POST /api/tables/{tableName}/rows` - Insert row
- `POST /api/tables/{tableName}/query` - Query rows
- `PUT /api/tables/{tableName}/rows` - Update rows
- `DELETE /api/tables/{tableName}/rows` - Delete rows
- `POST /api/tables/{tableName}/clone` - Clone table

## Features

- ✅ Create tables with custom schema
- ✅ Insert rows
- ✅ Query with conditions
- ✅ Update rows
- ✅ Delete rows
- ✅ Clone tables
- ✅ Real-time logs
- ✅ Responsive UI

## Technology Stack

- Angular 17
- TypeScript
- RxJS
- HttpClient for API communication
