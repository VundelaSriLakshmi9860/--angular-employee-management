# Employee Management Dashboard

## Project Overview

This is an Employee Management Dashboard developed using Angular as part of the Apprenticeship Program – Milestone M2.

The application allows users to view, add, edit, delete and search employee records. JSON Server is used as a mock REST API to store and retrieve employee data.

## Features

- View employee records in a table.
- Add new employees.
- Edit existing employee details.
- Delete employees with confirmation.
- Search employees by name.
- Filter employees by department and status.
- Form validation for required fields and email.
- Automatic employee list updates.
- API error handling.
- Loading indicators.
- Success notifications.

## Technologies Used

- Angular 20
- TypeScript
- HTML
- CSS
- JSON Server
- REST API

## Angular Concepts Used

- Standalone Components
- Data Binding
- Structural and Attribute Directives
- Services and Dependency Injection
- Angular Routing
- Reactive Forms
- HttpClient
- Observables
- Error Handling

## Setup Instructions

1. Clone the repository and open the project folder.
2. Install the dependencies using `npm install`.
3. Start the frontend using `npm start`.
4. Open another terminal and start the backend using `npm run server`.
5. Open `http://localhost:4200` in the browser.

Both the frontend and backend must be running.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /employees | Get all employees |
| GET | /employees/:id | Get an employee |
| POST | /employees | Add an employee |
| PUT | /employees/:id | Update an employee |
| DELETE | /employees/:id | Delete an employee |

## Assumptions

- JSON Server is used as a mock backend for local development.
- Employee IDs are generated automatically.
- Employees can have Active or Inactive status.
- Department options are predefined.
- Search and filtering are performed on the frontend.
- Authentication is outside the scope of this assignment.
- Employee data is sample data.

