import {register, login} from "../services/auth.service";
import type {Request, Response} from "express";

export const registerController = async (req: Request, res: Response) => {
    const {email, password} = req.body;
    try {
        const user = await register(email, password);
        return res.status(201).json(user);
    } catch (error: any) {
        return res.status(400).json({message: error.message})
    }
}

export const loginController = async (req: Request, res: Response) => {
    const {email, password} = req.body;
    try {
        const user = await login(email, password);
        return res.status(200).json(user);
    } catch (error: any) {
        return res.status(400).json({message: error.message})
    }
}