import db from "../db/config"


export default async function RegisterUser(
    username:string,
    email:string,
    password_hash:string,
    first_name:string,
    last_name:string,
) {
    const res = await db.query({
        text:"INSERT INTO Users(email,username,password_hash,first_name,last_name) VALUES($1,$2,$3,$4,$5) RETURNING id,username,email",
        values:[email,username,password_hash,first_name,last_name],
    })

    return res.rows[0];
}

export async function getUserByIdentifier(identifier:string,value:string){
    const res = await db.query({
        text:`SELECT id,username,email,password_hash FROM Users WHERE ${identifier}=$1`,
        values:[value],
    })
    if(res.rows.length == 1 )
        return res.rows[0];
    return null;
}

export async function checkUser(username:string,email?:string){
    let extended = "";
    const values = [username];
    if(email){
        extended = "OR email=$2"
        values.push(email);
    }
    const res = await db.query({
            text: `SELECT id,username,email FROM Users WHERE username=$1 ${extended}`,
            values,
        } 
    )
    if(res.rows.length > 0)
        return res.rows[0];
    return null;
}