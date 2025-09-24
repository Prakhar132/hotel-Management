const {
    HotelModel,
    GuestModel,
    RoomModel,
    ReservationModel,
    DNDModel,
    RoomControlModel,
    RoomServiceModel,
    TechnicalIssueModel,
    FeedbackModel,
    NotificationModel,
    RoomTemperatureModel
} = require('../models');

class HotelService {
    constructor() {
        this.hotelModel = new HotelModel();
        this.guestModel = new GuestModel();
        this.roomModel = new RoomModel();
        this.reservationModel = new ReservationModel();
        this.dndModel = new DNDModel();
        this.roomControlModel = new RoomControlModel();
        this.roomServiceModel = new RoomServiceModel();
        this.technicalIssueModel = new TechnicalIssueModel();
        this.feedbackModel = new FeedbackModel();
        this.notificationModel = new NotificationModel();
        this.roomTemperatureModel = new RoomTemperatureModel();
    }

    async getRoomDashboard(roomId) {
        try {
            // Get room information
            const room = await this.roomModel.findByRoomId(roomId);
            if (!room) {
                throw new Error('Room not found');
            }

            // Get hotel information
            const hotel = await this.hotelModel.findById(room.hotel_id);
            
            // Get active reservation
            const reservation = await this.reservationModel.findActiveByRoomId(roomId);
            
            if (!reservation) {
                return {
                    room_id: parseInt(roomId),
                    hotel: {
                        hotel_id: hotel.hotel_id,
                        name: hotel.name,
                        logo_url: hotel.logo_url,
                        established_year: hotel.established_year,
                        address: {
                            street: hotel.street,
                            city: hotel.city,
                            country: hotel.country,
                            postal_code: hotel.postal_code
                        }
                    },
                    guest: null,
                    reservation: null,
                    clean_room: null,
                    weather: { temp_c: 21, condition: "Partly Cloudy" },
                    controls: null,
                    dnd: null,
                    contact: { phone_number: "100" },
                    notifications: []
                };
            }

            // Get guest information
            const guest = await this.guestModel.findById(reservation.guest_id);
            
            // Get additional data
            const [dnd, controls, cleanRoom, notifications, temperature] = await Promise.all([
                this.dndModel.findLatestByReservationId(reservation.reservation_id),
                this.roomControlModel.findByReservationId(reservation.reservation_id),
                this.roomServiceModel.findByReservationIdAndType(reservation.reservation_id, 'clean room'),
                this.notificationModel.findByReservationId(reservation.reservation_id),
                this.roomTemperatureModel.findByReservationId(reservation.reservation_id)
            ]);

            // Format clean room data
            const latestCleanRoom = cleanRoom.length > 0 ? cleanRoom[0] : null;
            const cleanRoomData = latestCleanRoom ? {
                last_request_time: latestCleanRoom.request_time,
                status: latestCleanRoom.status === 'fulfilled' ? 'Fulfilled' : 'Requested',
                pending: latestCleanRoom.status !== 'fulfilled'
            } : null;

            // Format controls with temperature
            const controlsData = controls ? {
                master_light: Boolean(controls.master_light),
                reading_light: Boolean(controls.reading_light),
                master_curtain: Boolean(controls.master_curtain),
                master_window: Boolean(controls.master_window),
                light_mode: controls.light_mode,
                temperature: {
                    current_temp: temperature ? temperature.current_temp : 22,
                    set_temp: temperature ? temperature.set_temp : 22
                }
            } : null;

            // Format notifications
            const formattedNotifications = notifications.map(notif => ({
                id: notif.notification_id,
                message: notif.message,
                is_read: Boolean(notif.is_read)
            }));

            return {
                room_id: parseInt(roomId),
                hotel: {
                    hotel_id: hotel.hotel_id,
                    name: hotel.name,
                    logo_url: hotel.logo_url,
                    established_year: hotel.established_year,
                    address: {
                        street: hotel.street,
                        city: hotel.city,
                        country: hotel.country,
                        postal_code: hotel.postal_code
                    }
                },
                guest: {
                    guest_id: guest.guest_id,
                    name: guest.name,
                    language: guest.language
                },
                reservation: {
                    reservation_id: reservation.reservation_id,
                    check_in_time: reservation.check_in_time,
                    check_out_time: reservation.check_out_time,
                    is_checked_in: Boolean(reservation.is_checked_in),
                    number_of_adults: reservation.number_of_adults,
                    number_of_children: reservation.number_of_children
                },
                clean_room: cleanRoomData,
                weather: { temp_c: 21, condition: "Partly Cloudy" },
                controls: controlsData,
                dnd: dnd ? {
                    is_active: Boolean(dnd.is_active),
                    updated_time: dnd.updated_time
                } : null,
                contact: { phone_number: "100" },
                notifications: formattedNotifications
            };

        } catch (error) {
            throw error;
        }
    }

    async checkoutReservation(reservationId, checkoutData) {
        try {
            const updateData = {
                is_checked_in: 0,
                checked_out_at: checkoutData.time,
                checked_by: checkoutData.checked_by
            };

            const result = await this.reservationModel.update(reservationId, updateData);
            
            if (result.changes === 0) {
                throw new Error('Reservation not found');
            }

            return {
                reservation_id: parseInt(reservationId),
                is_checked_in: false,
                checked_out_at: checkoutData.time,
                message: "Checkout successful"
            };
        } catch (error) {
            throw error;
        }
    }

    async getCleanRoomServices(reservationId) {
        try {
            const services = await this.roomServiceModel.findByReservationIdAndType(reservationId, 'clean room');
            
            return services.map(service => ({
                service_id: service.service_id,
                reservation_id: service.reservation_id,
                service_type: service.service_type,
                request_time: service.request_time,
                status: service.status
            }));
        } catch (error) {
            throw error;
        }
    }

    async requestCleanRoom(requestData) {
        try {
            const serviceData = {
                reservation_id: requestData.reservation_id,
                service_type: 'clean room',
                status: 'requested',
                notes: requestData.notes || null
            };

            const result = await this.roomServiceModel.create(serviceData);

            return {
                service_id: result.id,
                status: 'requested',
                message: "Clean room request submitted"
            };
        } catch (error) {
            throw error;
        }
    }

    async updateDND(reservationId, dndData) {
        try {
            const dndRecord = {
                reservation_id: reservationId,
                is_active: dndData.is_active,
                updated_time: new Date().toISOString()
            };

            const result = await this.dndModel.create(dndRecord);

            return {
                reservation_id: parseInt(reservationId),
                is_active: dndData.is_active,
                updated_time: dndRecord.updated_time
            };
        } catch (error) {
            throw error;
        }
    }

    async updateRoomControls(roomId, controlsData) {
        try {
            // Get active reservation for this room
            const reservation = await this.reservationModel.findActiveByRoomId(roomId);
            if (!reservation) {
                throw new Error('No active reservation for this room');
            }

            // Check if controls exist
            const existingControls = await this.roomControlModel.findByReservationId(reservation.reservation_id);
            
            const updateData = {
                ...controlsData,
                updated_time: new Date().toISOString()
            };

            let result;
            if (existingControls) {
                result = await this.roomControlModel.update(existingControls.control_id, updateData);
            } else {
                updateData.reservation_id = reservation.reservation_id;
                result = await this.roomControlModel.create(updateData);
            }

            // Get updated controls
            const updatedControls = await this.roomControlModel.findByReservationId(reservation.reservation_id);

            return {
                room_id: parseInt(roomId),
                controls: {
                    master_light: Boolean(updatedControls.master_light),
                    reading_light: Boolean(updatedControls.reading_light),
                    master_curtain: Boolean(updatedControls.master_curtain),
                    master_window: Boolean(updatedControls.master_window),
                    light_mode: updatedControls.light_mode
                },
                updated_time: updatedControls.updated_time
            };
        } catch (error) {
            throw error;
        }
    }

    async reportTechnicalIssue(issueData) {
        try {
            const result = await this.technicalIssueModel.create({
                reservation_id: issueData.reservation_id,
                room_id: issueData.room_id,
                description: issueData.description,
                status: 'open'
            });

            return {
                issue_id: result.id,
                status: 'open',
                message: "Technical issue reported successfully"
            };
        } catch (error) {
            throw error;
        }
    }

    async submitFeedback(feedbackData) {
        try {
            const result = await this.feedbackModel.create({
                reservation_id: feedbackData.reservation_id,
                rating: feedbackData.rating,
                comments: feedbackData.comments,
                status: 'submitted'
            });

            return {
                feedback_id: result.id,
                status: 'submitted',
                message: "Thank you for your feedback!"
            };
        } catch (error) {
            throw error;
        }
    }
}

module.exports = HotelService;
