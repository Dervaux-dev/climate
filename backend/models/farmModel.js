//create farm model
const db = require('../config/db');

class farm {
    static async createFarm(name, longitude, latitude, size, owner_id, crop_type) {
        const [result] = await db.execute(
            'INSERT INTO farms (name, longitude, latitude, size, owner_id, crop_type) VALUES (?, ?, ?, ?, ?, ?)',
            [name, longitude, latitude, size, owner_id, crop_type]
        );

        return {
            id: result.insertId,
            name,
            longitude,
            latitude,
            size,
            owner_id,
            crop_type
        };
    }

    static async getFarm(id) {
        const [rows] = await db.execute('SELECT * FROM farms WHERE id = ?', [id]);
        return rows[0];
    }

    static async getAllFarms() {
        const [rows] = await db.execute('SELECT * FROM farms ORDER BY id DESC');
        return rows;
    }
}

module.exports = farm;