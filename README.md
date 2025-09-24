# Hotel Management System

A complete hotel management API system with JWT authentication and comprehensive room management features.

## Features

✅ **JWT Authentication**
- Login with access/refresh tokens
- Protected routes with middleware
- Token refresh functionality

✅ **Hotel Management APIs**
- Room dashboard with complete information
- Guest checkout system
- Room cleaning service requests
- Do Not Disturb (DND) functionality
- Room lighting and control system
- Technical issue reporting
- Guest feedback system

✅ **Database Integration**
- SQLite database with 10+ tables
- Sample data for testing
- Proper relationships and constraints

## Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Start the Server**
```bash
npm start
# or for development
npm run dev
```

3. **Test the API**
```bash
# Login to get token
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'

# Use token for protected routes
curl -H "Authorization: Bearer <your_token>" \
  http://localhost:4000/api/rooms/1/dashboard
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token

### Hotel Management
- `GET /api/rooms/{room_id}/dashboard` - Get room dashboard
- `POST /api/reservations/{id}/checkout` - Checkout guest
- `GET /api/reservations/{id}/services/clean-room` - Get clean room status
- `POST /api/services/clean-room` - Request room cleaning
- `PATCH /api/reservations/{id}/dnd` - Update DND status
- `PATCH /api/rooms/{id}/controls` - Control room lighting
- `POST /api/technical-issues` - Report technical issues
- `POST /api/feedback` - Submit guest feedback

## Environment Variables

Create a `.env` file:
```
PORT=4000
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
NODE_ENV=development
```

## Database Schema

The system uses SQLite with the following tables:
- `do_not_disturb` - DND status
- `feedback` - Guest feedback
- `reservations` - Room bookings
- `rooms` - Hotel rooms
- `notifications` - System notifications
- `room_controls` - Lighting controls
- `room_services` - Service requests
- `room_temperature` - Temperature settings
- `technical_issues` - Issue reports
- `languages` - Language support

## Test Data

Default users:
- Admin: `admin` / `password123`
- User: `user` / `password123`

Sample rooms: 101, 102, 201, 202
Sample reservations with active bookings for testing

## Project Structure

```
hotelManagment/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── env.js
│   │   └── jwt.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   └── hotelController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── hotel.js
│   │   └── protected.js
│   └── utils/
│       └── users.js
├── server.js
├── package.json
├── .env
├── README.md
└── API_DOCUMENTATION.md
```

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting (100 requests/minute)
- Input validation
- SQL injection protection

## Testing

All APIs have been tested and verified working:
- ✅ Authentication (login/refresh)
- ✅ Dashboard API
- ✅ DND functionality
- ✅ Room controls
- ✅ Clean room service
- ✅ Technical issues
- ✅ Feedback system
- ✅ Checkout process

See `API_DOCUMENTATION.md` for detailed API documentation with examples.
