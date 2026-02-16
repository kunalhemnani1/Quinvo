import { Response, Request } from "express";
import { compareHash, genrateHash } from "../utils/bycrpt";
import RegisterUser, { checkUser, getUserByIdentifier } from "../models/auth.model";
import sendTokenResponse, { genrateToken, verifyToken } from "../utils/jwt";


function isValidPassword(password: string): boolean {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return passwordRegex.test(password);
}
function isValidEmail(email: string): boolean {
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    return emailRegex.test(email);
}
function isValidUsername(username: string): boolean {
    const usernameRegex = /^[a-zA-Z0-9_]{3,30}$/;
    return usernameRegex.test(username);
}

export async function loginController(req: Request, res: Response) {
    try {
        const { email, password, username }: { email: string, password: string, username: string } = req.body;

        if ((!email && !username) || (!password)) {
            return res.status(400).json({ success: false, message: "Invalid fields" });
        }
        if (!isValidPassword(password))
            return res.status(400).json({ success: false, message: "Invalid password" });
        let userIdentifer = "", value = "";
        if (email) {
            if (!isValidEmail(email)) {
                return res.status(400).json({ success: false, message: "Invalid email" });
            }
            value = email;
            userIdentifer = "email";

        } else {
            if (!isValidUsername(username))
                return res.status(400).json({ success: false, message: "Invalid username" })
            value = username;
            userIdentifer = "username";
        }
        const user = await getUserByIdentifier(userIdentifer, value);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        const isMatch = await compareHash(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ sucess: false, type: "password.mismatch", message: "Invalid password" });
        }
        sendTokenResponse(await genrateToken({ username: user.username, id: user.id, email: user.email }), res);
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export async function registerController(req: Request, res: Response) {
    try {
        const { username, email, password, first_name, last_name }: {
            username: string,
            email: string,
            password: string,
            first_name: string,
            last_name: string,
        } = req.body;
        if (!username || !email || !password || !first_name || !last_name) {
            return res.status(400).json({ message: "Invalid fields" });
        }
        if (!isValidEmail(email) || !isValidUsername(username) || !isValidPassword(password)) {
            return res.status(400).json({ message: "Invalid input" });
        }
        const hashedPassword = await genrateHash(password);


        const exists = await checkUser(username, email);
        if (exists) {
            return res.status(409).json({ message: "User already exists", success: false });
        }

        const user = await RegisterUser(username, email, hashedPassword, first_name, last_name);
        const userToken = await genrateToken({
            username: user.username,
            id: user.id,
            email: user.email,
        });
        sendTokenResponse(userToken, res);

    } catch (err) {
        console.log(err);
        if (err instanceof Error) {
            return res.status(500).json({ message: "Internal server error" })
        }
    }
}

export async function sessionController(req: Request, res: Response) {
    try {
        const session_token = req.cookies["session_token"];
        console.log(req.cookies);
        const jwtVerify = verifyToken(session_token)
        if (jwtVerify)
            res.json({ success: true, user: jwtVerify, token: session_token });
        else
            res.json({ success: false, user: null })
    } catch (err) {
        // console.log(err)
        res.status(500).json({ error: "Internal server error" });
    }
}

export async function logout(req: Request, res: Response) {
    try {
        res.status(200).clearCookie("session_token", {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
        }).json({
            success: true,
        })
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}