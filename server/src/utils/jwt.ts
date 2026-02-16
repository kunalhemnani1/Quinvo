import { Response } from 'express';
import {sign,verify} from 'jsonwebtoken';

const JWT_SECRET:string = process.env.JWT_SECRET || 'your_jwt_secret_key';

export async function genrateToken(payload:object):Promise<string> {
    return await sign(payload,JWT_SECRET,{expiresIn:'14d'});
}   

export function verifyToken(token:string){
    return verify(token,JWT_SECRET)
}

export default function sendTokenResponse(token:string,res:Response){
    res.status(200).cookie("session_token",token,{
        httpOnly:true,
        secure:true,
        sameSite:'lax', 
    }).json({
        success:true,
    })
}