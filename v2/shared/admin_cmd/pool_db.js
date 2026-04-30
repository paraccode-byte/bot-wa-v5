import mysql from "mysql2/promise";
import fs from 'fs';
const db = fs.readFileSync('./db.txt', 'utf-8');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '87d94d7efa38737c',
    database: db.trim(),
    waitForConnections: true,
    connectionLimit: 3,
    queueLimit: 0
})

export async function write_data(id, jid, banner, name) {
    console.log('id: ', id)
    try {
        const [rows] = await pool.execute(
            `INSERT INTO data_grup (id, jid, banner, name) VALUES (?, ?, ?, ?)`,
            [id, jid, banner, name]
        )
        if (rows.length === 0) return null;
        if (rows.affectedRows === 0) {
            return null;
        } else {
            return true;
        };
    } catch (err) {
        console.error(err);
    }
}

export async function read_data({table, where, i}) {
    try {
        const [rows] = await pool.execute(`SELECT * FROM ${table} WHERE ${where} = ?`, [i]);
        if (rows.length === 0) return null;
        if (rows.affectedRows === 0) {
            return null;
        } else {
            return rows;
        };
    } catch (error) {

    }
}
