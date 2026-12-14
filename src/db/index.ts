import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
    connectionString:config.connectionString
})

export const initdb=async()=>{
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL,
            role VARCHAR(20) DEFAULT 'attendee',

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )`
        )
        await pool.query(`
            CREATE TABLE IF NOT EXISTS events(
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description VARCHAR(500) NOT NULL,
            category VARCHAR(50) NOT NULL,
            date VARCHAR(20) NOT NULL,
            location VARCHAR(100) NOT NULL,
            total_seats INTEGER NOT NULL CHECK(total_seats > 0),
            available_seats INTEGER NOT NULL
            CHECK(available_seats>=0 AND available_seats<=total_seats),
            organizer_id INTEGER NOT NULL REFERENCES users(id)
            ON DELETE RESTRICT,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`)
        console.log("database connected successfully");

    }catch(error){
        console.log(error)
    }
}
