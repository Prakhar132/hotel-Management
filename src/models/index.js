const db = require('../config/database');

class BaseModel {
    constructor(tableName, idColumn) {
        this.tableName = tableName;
        this.idColumn = idColumn || `${tableName.slice(0, -1)}_id`;
        this.db = db;
    }

    findById(id) {
        return new Promise((resolve, reject) => {
            this.db.get(`SELECT * FROM ${this.tableName} WHERE ${this.idColumn} = ?`, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    findAll() {
        return new Promise((resolve, reject) => {
            this.db.all(`SELECT * FROM ${this.tableName}`, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    create(data) {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const placeholders = keys.map(() => '?').join(', ');
        
        return new Promise((resolve, reject) => {
            this.db.run(
                `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${placeholders})`,
                values,
                function(err) {
                    if (err) reject(err);
                    else resolve({ id: this.lastID, ...data });
                }
            );
        });
    }

    update(id, data) {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        
        return new Promise((resolve, reject) => {
            this.db.run(
                `UPDATE ${this.tableName} SET ${setClause} WHERE ${this.idColumn} = ?`,
                [...values, id],
                function(err) {
                    if (err) reject(err);
                    else resolve({ changes: this.changes });
                }
            );
        });
    }
}

class HotelModel extends BaseModel {
    constructor() {
        super('hotels');
    }
}

class GuestModel extends BaseModel {
    constructor() {
        super('guests');
    }
}

class RoomModel extends BaseModel {
    constructor() {
        super('rooms');
    }

    findByRoomId(roomId) {
        return new Promise((resolve, reject) => {
            this.db.get(`SELECT * FROM rooms WHERE room_id = ?`, [roomId], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }
}

class ReservationModel extends BaseModel {
    constructor() {
        super('reservations');
    }

    findActiveByRoomId(roomId) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT * FROM reservations WHERE room_id = ? AND is_checked_in = 1`,
                [roomId],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }
}

class DNDModel extends BaseModel {
    constructor() {
        super('do_not_disturb');
    }

    findLatestByReservationId(reservationId) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT * FROM do_not_disturb WHERE reservation_id = ? ORDER BY updated_time DESC LIMIT 1`,
                [reservationId],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }
}

class RoomControlModel extends BaseModel {
    constructor() {
        super('room_controls', 'control_id');
    }

    findByReservationId(reservationId) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT * FROM room_controls WHERE reservation_id = ?`,
                [reservationId],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }
}

class RoomServiceModel extends BaseModel {
    constructor() {
        super('room_services');
    }

    findByReservationIdAndType(reservationId, serviceType) {
        return new Promise((resolve, reject) => {
            this.db.all(
                `SELECT * FROM room_services WHERE reservation_id = ? AND service_type = ? ORDER BY request_time DESC`,
                [reservationId, serviceType],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                }
            );
        });
    }
}

class TechnicalIssueModel extends BaseModel {
    constructor() {
        super('technical_issues');
    }
}

class FeedbackModel extends BaseModel {
    constructor() {
        super('feedback');
    }
}

class NotificationModel extends BaseModel {
    constructor() {
        super('notifications');
    }

    findByReservationId(reservationId, limit = 5) {
        return new Promise((resolve, reject) => {
            this.db.all(
                `SELECT * FROM notifications WHERE reservation_id = ? ORDER BY created_time DESC LIMIT ?`,
                [reservationId, limit],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                }
            );
        });
    }
}

class RoomTemperatureModel extends BaseModel {
    constructor() {
        super('room_temperature');
    }

    findByReservationId(reservationId) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT * FROM room_temperature WHERE reservation_id = ?`,
                [reservationId],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }
}

module.exports = {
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
};
