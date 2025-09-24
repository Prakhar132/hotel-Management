# Hotel Management System - Clean Architecture

## Architecture Overview

This project follows clean architecture principles with clear separation of concerns across multiple layers:

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                       │
├─────────────────────────────────────────────────────────────────┤
│  Routes (src/routes/)                                           │
│  • hotel.js - Hotel management endpoints                       │
│  • auth.js - Authentication endpoints                          │
│  • protected.js - Protected route examples                     │
└─────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                        CONTROLLER LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│  Controllers (src/controllers/)                                 │
│  • hotelController.js - Request/response handling              │
│  • authController.js - Authentication logic                    │
│  • dashboardController.js - Dashboard specific logic           │
└─────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                         SERVICE LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│  Services (src/services/)                                       │
│  • hotelService.js - Business logic implementation             │
│  • All business rules and validations                          │
└─────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                          MODEL LAYER                            │
├─────────────────────────────────────────────────────────────────┤
│  Models (src/models/)                                           │
│  • index.js - All database models                              │
│  • BaseModel - Common CRUD operations                          │
│  • Specific models for each entity                             │
└─────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATABASE LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│  Database (src/config/)                                         │
│  • database.js - SQLite connection and schema                  │
│  • 12 tables with proper relationships                         │
└─────────────────────────────────────────────────────────────────┘
```

## Layer Responsibilities

### 1. Router Layer (src/routes/)
- **Purpose**: Define API endpoints and route requests
- **Responsibilities**:
  - HTTP method definitions (GET, POST, PATCH, etc.)
  - Route parameter extraction
  - Middleware application (authentication)
  - Request routing to appropriate controllers

### 2. Controller Layer (src/controllers/)
- **Purpose**: Handle HTTP requests and responses
- **Responsibilities**:
  - Request validation
  - Parameter extraction and sanitization
  - Service layer invocation
  - Response formatting
  - Error handling and HTTP status codes

### 3. Service Layer (src/services/)
- **Purpose**: Implement business logic
- **Responsibilities**:
  - Business rule enforcement
  - Data transformation
  - Complex operations coordination
  - Integration between multiple models
  - Business-specific validations

### 4. Model Layer (src/models/)
- **Purpose**: Data access and persistence
- **Responsibilities**:
  - Database operations (CRUD)
  - Data validation at persistence level
  - Query construction
  - Result mapping

### 5. Database Layer (src/config/)
- **Purpose**: Database connection and schema management
- **Responsibilities**:
  - Database connection setup
  - Table creation and management
  - Sample data insertion
  - Database configuration

## Benefits of This Architecture

1. **Separation of Concerns**: Each layer has a specific responsibility
2. **Testability**: Easy to unit test each layer independently
3. **Maintainability**: Changes in one layer don't affect others
4. **Scalability**: Easy to add new features or modify existing ones
5. **Reusability**: Service and model layers can be reused across different controllers

## API Implementation

All 8 required APIs have been implemented following this architecture:

1. **Dashboard API** - Complex data aggregation from multiple models
2. **Checkout API** - Business logic for guest checkout process
3. **Clean Room APIs** - Service request management
4. **DND API** - Simple state management
5. **Room Controls API** - Device control with validation
6. **Technical Issues API** - Issue reporting system
7. **Feedback API** - Guest feedback collection

Each API follows the same pattern:
Route → Controller → Service → Model → Database

## Database Schema

The system uses 12 tables with proper relationships:
- hotels, guests, rooms, reservations
- do_not_disturb, feedback, notifications
- room_controls, room_services, room_temperature
- technical_issues, languages

## Security & Middleware

- JWT authentication middleware protects all hotel APIs
- Input validation at controller level
- SQL injection protection through parameterized queries
- Rate limiting for API protection

This architecture ensures the system is robust, maintainable, and follows industry best practices.
