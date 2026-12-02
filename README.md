# StudyTrack – Express Backend

## Project Overview

StudyTrack is a student assignment management application that allows students to create, view, update, and delete academic assignments. The backend provides a REST API using Express.js and connects to MongoDB Atlas for persistent data storage.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- JavaScript
- REST API
- Render
- GitHub

## Backend Features

- Retrieve assignments from MongoDB
- Create new assignments
- Update existing assignments
- Delete assignments
- Update assignment completion status
- JSON responses
- Integration with Vue.js frontend
- Cloud database connectivity

## Database Structure

Each assignment document contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique assignment identifier |
| title | String | Assignment title |
| course | String | Course name |
| description | String | Assignment description |
| dueDate | String | Assignment deadline |
| priority | String | Low, Medium, or High |
| completed | Boolean | Assignment completion status |

## CRUD Operations

- Create (POST): Adds a new assignment.
- Read (GET): Retrieves assignments from the database.
- Update (PUT/PATCH): Modifies assignment details or completion status, depending on the implemented route.
- Delete (DELETE): Removes an assignment from the database.

## Project Architecture

Vue.js Frontend → Express.js REST API → MongoDB Atlas

The Express server receives HTTP requests from the Vue frontend, performs the requested database operations, and returns JSON responses.

## Local Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install`.
4. Configure the MongoDB connection string using environment variables.
5. Run `npm start`.

## Deployment

The Express backend is deployed as a Render Web Service and connected to MongoDB Atlas.

Backend URL:
https://sidhartha-express.onrender.com

REST API URL:
https://sidhartha-express.onrender.com/api

Frontend URL:
https://sidhartha-vue.onrender.com

## Developer

Sidhartha Javvadi

University of New Haven

## Conclusion

The StudyTrack backend demonstrates REST API development, MongoDB database integration, CRUD operations, frontend-backend communication, and cloud deployment using Render.