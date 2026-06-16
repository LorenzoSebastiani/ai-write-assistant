import {prisma} from "../lib/prisma"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (email: string, password: string) => {
    const exsistingUser = await prisma.user.findUnique({where: {email}});

    if(exsistingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {email: email, password_hash: hashedPassword} as any
    })

    const token = jwt.sign({id: user.id, email: user.email}, process.env.JWT_SECRET!)
    const { password_hash, ...rest} = user;

    return {
        token,
        user: rest
    }
}

export const login = async (email: string, password: string) => {
    const exsistingUser = await prisma.user.findUnique({where: {email}});

    if(!exsistingUser) {
        throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, exsistingUser.password_hash);

    if(!isPasswordValid) {
        throw new Error("Invalid password");
    }
    
    const token = jwt.sign({id: exsistingUser.id, email: exsistingUser.email}, process.env.JWT_SECRET!);
    const {password_hash, ...rest} = exsistingUser;

    return {
        token,
        user: rest
    }
}