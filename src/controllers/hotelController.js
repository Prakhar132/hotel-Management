const HotelService = require('../services/hotelService');

class HotelController {
    constructor() {
        this.hotelService = new HotelService();
    }

    async getRoomDashboard(req, res) {
        try {
            const { room_id } = req.params;
            
            if (!room_id) {
                return res.status(400).json({ error: 'room_id is required' });
            }

            const dashboard = await this.hotelService.getRoomDashboard(room_id);
            res.json(dashboard);
        } catch (error) {
            console.error('Dashboard error:', error);
            if (error.message === 'Room not found') {
                return res.status(404).json({ error: 'Room not found' });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async checkoutReservation(req, res) {
        try {
            const { reservation_id } = req.params;
            const checkoutData = req.body;

            if (!reservation_id) {
                return res.status(400).json({ error: 'reservation_id is required' });
            }

            if (!checkoutData.checked_by || !checkoutData.time) {
                return res.status(400).json({ error: 'checked_by and time are required' });
            }

            const result = await this.hotelService.checkoutReservation(reservation_id, checkoutData);
            res.json(result);
        } catch (error) {
            console.error('Checkout error:', error);
            if (error.message === 'Reservation not found') {
                return res.status(404).json({ error: 'Reservation not found' });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async getCleanRoomServices(req, res) {
        try {
            const { reservation_id } = req.params;

            if (!reservation_id) {
                return res.status(400).json({ error: 'reservation_id is required' });
            }

            const services = await this.hotelService.getCleanRoomServices(reservation_id);
            res.json(services);
        } catch (error) {
            console.error('Get clean room services error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async requestCleanRoom(req, res) {
        try {
            const requestData = req.body;

            if (!requestData.reservation_id) {
                return res.status(400).json({ error: 'reservation_id is required' });
            }

            const result = await this.hotelService.requestCleanRoom(requestData);
            res.status(201).json(result);
        } catch (error) {
            console.error('Request clean room error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async updateDND(req, res) {
        try {
            const { reservation_id } = req.params;
            const dndData = req.body;

            if (!reservation_id) {
                return res.status(400).json({ error: 'reservation_id is required' });
            }

            if (typeof dndData.is_active !== 'boolean') {
                return res.status(400).json({ error: 'is_active must be boolean' });
            }

            const result = await this.hotelService.updateDND(reservation_id, dndData);
            res.json(result);
        } catch (error) {
            console.error('Update DND error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async updateRoomControls(req, res) {
        try {
            const { room_id } = req.params;
            const controlsData = req.body;

            if (!room_id) {
                return res.status(400).json({ error: 'room_id is required' });
            }

            const result = await this.hotelService.updateRoomControls(room_id, controlsData);
            res.json(result);
        } catch (error) {
            console.error('Update room controls error:', error);
            if (error.message === 'No active reservation for this room') {
                return res.status(404).json({ error: 'No active reservation for this room' });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async reportTechnicalIssue(req, res) {
        try {
            const issueData = req.body;

            if (!issueData.reservation_id || !issueData.room_id || !issueData.description) {
                return res.status(400).json({ 
                    error: 'reservation_id, room_id, and description are required' 
                });
            }

            const result = await this.hotelService.reportTechnicalIssue(issueData);
            res.status(201).json(result);
        } catch (error) {
            console.error('Report technical issue error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async submitFeedback(req, res) {
        try {
            const feedbackData = req.body;

            if (!feedbackData.reservation_id || !feedbackData.rating) {
                return res.status(400).json({ error: 'reservation_id and rating are required' });
            }

            if (feedbackData.rating < 1 || feedbackData.rating > 5) {
                return res.status(400).json({ error: 'rating must be between 1 and 5' });
            }

            const result = await this.hotelService.submitFeedback(feedbackData);
            res.status(201).json(result);
        } catch (error) {
            console.error('Submit feedback error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}

module.exports = new HotelController();
