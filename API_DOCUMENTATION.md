# Hotel Management API Documentation

## Overview
Complete hotel management system with JWT authentication and comprehensive room management features.

## Base URL
```
http://localhost:4000
```

## Authentication
All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <access_token>
```

## API Endpoints

### Authentication APIs

#### 1. Login
```
POST /api/auth/login
```
**Body:**
```json
{
  "username": "admin",
  "password": "password123"
}
```
**Response:**
```json
{
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### 2. Refresh Token
```
POST /api/auth/refresh
```
**Body:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```
**Response:**
```json
{
  "accessToken": "new_jwt_access_token"
}
```

### Hotel Management APIs

#### 3. Dashboard API
```
GET /api/rooms/{room_id}/dashboard
```
**Headers:** Authorization: Bearer <token>

**Response:**
```json
{
  "hotel": {
    "room_number": "101",
    "capacity_adults": 2,
    "capacity_children": 1
  },
  "guest": {
    "guest_id": 1
  },
  "reservation": {
    "reservation_id": 1,
    "check_in_time": "2024-01-15 14:00:00",
    "check_out_time": "2024-01-18 11:00:00",
    "number_of_adults": 2,
    "number_of_children": 1
  },
  "clean_room": null,
  "weather": {
    "temp": 23.5,
    "condition": "sunny"
  },
  "controls": {
    "master_light": true,
    "reading_light": false,
    "master_curtain": true,
    "master_window": false,
    "light_mode": "normal"
  },
  "dnd": null,
  "contact": {
    "front_desk": "+1-555-0123"
  },
  "notifications": []
}
```

#### 4. Checkout API
```
POST /api/reservations/{id}/checkout
```
**Headers:** Authorization: Bearer <token>

**Response:**
```json
{
  "message": "Checkout successful",
  "reservation_id": "1"
}
```

#### 5. Clean Room Service APIs

**Get Clean Room Service:**
```
GET /api/reservations/{id}/services/clean-room
```
**Headers:** Authorization: Bearer <token>

**Response:**
```json
{
  "service_id": 1,
  "reservation_id": 1,
  "service_type": "clean-room",
  "status": "requested",
  "request_time": "2025-09-23 19:07:19"
}
```

**Request Clean Room Service:**
```
POST /api/services/clean-room
```
**Headers:** Authorization: Bearer <token>

**Body:**
```json
{
  "reservation_id": 1
}
```

**Response:**
```json
{
  "message": "Clean room service requested",
  "service_id": 1,
  "reservation_id": 1
}
```

#### 6. Do Not Disturb (DND) API
```
PATCH /api/reservations/{id}/dnd
```
**Headers:** Authorization: Bearer <token>

**Body:**
```json
{
  "is_active": true
}
```

**Response:**
```json
{
  "message": "DND status updated",
  "dnd_id": 1,
  "reservation_id": "1",
  "is_active": true
}
```

#### 7. Lighting Control API
```
PATCH /api/rooms/{id}/controls
```
**Headers:** Authorization: Bearer <token>

**Body:**
```json
{
  "master_light": false,
  "reading_light": true,
  "master_curtain": true,
  "master_window": false,
  "light_mode": "dim"
}
```

**Response:**
```json
{
  "message": "Room controls updated",
  "room_id": "1"
}
```

#### 8. Technical Issues API
```
POST /api/technical-issues
```
**Headers:** Authorization: Bearer <token>

**Body:**
```json
{
  "reservation_id": 1,
  "description": "Air conditioning not working properly"
}
```

**Response:**
```json
{
  "message": "Technical issue reported",
  "issue_id": 1,
  "reservation_id": 1,
  "description": "Air conditioning not working properly"
}
```

#### 9. Feedback API
```
POST /api/feedback
```
**Headers:** Authorization: Bearer <token>

**Body:**
```json
{
  "reservation_id": 1,
  "rating": 5,
  "comments": "Excellent service and clean room!"
}
```

**Response:**
```json
{
  "message": "Feedback submitted",
  "feedback_id": 1,
  "reservation_id": 1,
  "rating": 5,
  "comments": "Excellent service and clean room!"
}
```

## Database Schema

### Tables Created:
1. **do_not_disturb** - DND status tracking
2. **feedback** - Guest feedback and ratings
3. **reservations** - Room reservations
4. **rooms** - Hotel room information
5. **languages** - Supported languages
6. **notifications** - System notifications
7. **room_controls** - Room lighting and control settings
8. **room_services** - Room service requests
9. **room_temperature** - Temperature control
10. **technical_issues** - Technical issue reports

## Test Users
- Username: `admin`, Password: `password123` (admin role)
- Username: `user`, Password: `password123` (user role)

## Sample Data
The system includes sample rooms (101, 102, 201, 202) and test reservations for testing purposes.

## Error Responses
All APIs return appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

## Rate Limiting
API requests are limited to 100 requests per minute per IP address.
