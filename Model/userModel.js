import db from '../Db/db.js';
const table = "users";

class UserModel{
     static async createUser({name,email, password,role}){
        const sql =`INSERT INTO ${table} (name,email,password,role) VALUES (?,?,?,?)`;
        const [result] = await db.execute(sql,[name,email,password,role]);
        return result.insertId;
     }

    static async getAllUsers(){
        const sql = `SELECT id,name,email,role FROM ${table}`;
        const [rows] = await db.execute(sql);
        return rows;
    }

    static async getUserByEmail(email){
        const sql = `SELECT * FROM ${table} WHERE email = ?`;
        const [rows] = await db.execute(sql,[email]);
        return rows[0];
    }

    static async getUserById(id){
        const sql = `SELECT id,name,email,role FROM ${table} WHERE id = ?`;
        const [rows] = await db.execute(sql,[id]);
        return rows[0];
    }

    static async updatePassword(id, hashedPassword){
        const sql = `UPDATE ${table} SET password = ? WHERE id = ?`;
        const [result] = await db.execute(sql,[hashedPassword,id]);
        return result.affectedRows;
    }

    static async updateRole(id, role){
        const sql = `UPDATE ${table} SET role = ? WHERE id = ?`;
        const [result] = await db.execute(sql,[role,id]);
        return result.affectedRows;
    }   

    static async deleteUser(id){
        const sql = `DELETE FROM ${table} WHERE id = ?`;
        const [result] = await db.execute(sql,[id]);
        return result.affectedRows;
    }
}

export default UserModel;

