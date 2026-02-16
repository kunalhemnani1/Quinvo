import bycrpt from 'bcrypt';

export async function genrateHash(password:string):Promise<string>{
    const saltRounds = 10;
    const hash = await bycrpt.hash(password,saltRounds)
    return hash;
}

export async function compareHash(password:string,hash:string):Promise<boolean>{
    return await bycrpt.compare(password,hash);
}