import { pool } from "../db";
import type { IUser } from "./user.interface"
import bcrypt from 'bcrypt'

const createUserIntoDB=async(payload:IUser)=>{
    const {name,email,password,role}=payload;
    const hashedPassword = await bcrypt.hash(password,12);
    const result = await pool.query(`
        INSERT INTO users(name,email,password,role) VALUES
        ($1, $2, $3,COALESCE($4, 'attended')) RETURNING *`,[name,email,hashedPassword,role]);
        delete result.rows[0].password;
        return result
};

const getAllUser=async()=>{
    const result = await pool.query(`
        SELECT * FROM users`);
    return result;
};

const getOneUser=async(id:number)=>{
    const result = await pool.query(`
        SELECT * FROM users WHERE id=$1`,[id]);
    return result;
};

const updateUser=async(id:number,payload:IUser)=>{
    const {name,email,password,role}=payload;
    const result = await pool.query(`
        UPDATE users SET
        name = COALESCE($1, name),
        email = COALESCE($2, email),
        password = COALESCE($3, password),
        role = COALESCE($4, role),
        updated_at = NOW()
        WHERE id=$5 RETURNING name, email,updated_at
        `,[name??null,email??null,password??null,role??null,id])
        return result
};

const deleteUser=async(id:number)=>{
    const result = await pool.query(`
        DELETE FROM users WHERE id=$1 RETURNING *
        `,[id]);
    return result
};

export const userServices={
    createUserIntoDB,
    getAllUser,
    getOneUser,
    updateUser,
    deleteUser
}