const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const hotelController = require('../controllers/hotelController');

// Dashboard API
router.get('/rooms/:room_id/dashboard', authenticate, hotelController.getRoomDashboard.bind(hotelController));

// Checkout API
router.post('/reservations/:reservation_id/checkout', authenticate, hotelController.checkoutReservation.bind(hotelController));

// Cleaning Room APIs
router.get('/reservations/:reservation_id/services/clean-room', authenticate, hotelController.getCleanRoomServices.bind(hotelController));
router.post('/services/clean-room', authenticate, hotelController.requestCleanRoom.bind(hotelController));

// DND API
router.patch('/reservations/:reservation_id/dnd', authenticate, hotelController.updateDND.bind(hotelController));

// Lighting Control API
router.patch('/rooms/:room_id/controls', authenticate, hotelController.updateRoomControls.bind(hotelController));

// Technical Issues API
router.post('/technical-issues', authenticate, hotelController.reportTechnicalIssue.bind(hotelController));

// Feedback API
router.post('/feedback', authenticate, hotelController.submitFeedback.bind(hotelController));

module.exports = router;
