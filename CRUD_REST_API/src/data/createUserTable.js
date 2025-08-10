import pool from "../config/db.js";

const  createUserTable = async ()=> {
    const querytext = `
    CREATE TABLE IF EXISTS users,{
    id SERIAL PRIMARY KEY,
    name  VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
}`
};

try{
    pool.query(querytext);
    console.log("USer table created if not exists");
}catch(error){
    console.log(error);

}
export default createUserTable;