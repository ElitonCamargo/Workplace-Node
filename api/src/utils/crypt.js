import bcrypt from 'bcryptjs';
import crypto from "crypto";

export const generateHash = async (value,saltRounds=10)=>{
    const value_hash = await bcrypt.hash(value, saltRounds);
    return value_hash;
}

export const compareHash = async(value, hash)=>{
    const match = await bcrypt.compare(value, hash);
    return match;
}

export const generateToken = (n = 64)=>{
    return crypto.randomBytes(n).toString("hex");
}