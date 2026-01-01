# API Contracts

## Overview
This document outlines the API contracts for the Zurich Fitness website.

## Endpoints

### 1. Create Lead (Book Free Trial)
- **URL**: `/api/leads`
- **Method**: `POST`
- **Description**: Creates a new lead when a user books a free trial.
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john@example.com",  // Optional
    "goal": "weight_loss"         // Enum: weight_loss, muscle_building, general_fitness, personal_training
  }
  ```
- **Response**:
  - **Success (200 OK)**:
    ```json
    {
      "id": "unique_uuid",
      "name": "John Doe",
      "status": "pending",
      "created_at": "2023-10-27T10:00:00Z"
    }
    ```
  - **Error (422 Unprocessable Entity)**: Validation error.

## Data Models

### Lead Model
- `id`: String (UUID)
- `name`: String
- `phone`: String
- `email`: String (Optional)
- `goal`: String
- `created_at`: DateTime
- `status`: String (default: "new")
