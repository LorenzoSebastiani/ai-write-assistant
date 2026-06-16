import type { Request, Response } from "express";
export declare const registerController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const loginController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
