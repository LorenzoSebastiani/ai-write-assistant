import jwt from "jsonwebtoken";
import type {Request, Response, NextFunction} from "express"

declare global {
    namespace Express {
        interface Request {
            user?: {id: string, email: string}
        }
    }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json({message: "Unexsisting token"});
    }

    const token = authHeader.split(" ")[1];

    if(!token) {
        return res.status(401).json({message: "Token not allowed"});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);

        req.user = decoded as {id: string, email: string};
        next();
    } catch (error) {
        res.status(401).json({message: "Invalid token"});
    }
}