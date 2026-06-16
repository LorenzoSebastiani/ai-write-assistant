"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const prisma_1 = require("../lib/prisma");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const register = async (email, password) => {
    const exsistingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (exsistingUser) {
        throw new Error("User already exists");
    }
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    const user = await prisma_1.prisma.user.create({
        data: { email: email, password_hash: hashedPassword }
    });
    const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET);
    const { password_hash, ...rest } = user;
    return {
        token,
        user: rest
    };
};
exports.register = register;
const login = async (email, password) => {
    const exsistingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!exsistingUser) {
        throw new Error("User not found");
    }
    const isPasswordValid = await bcrypt_1.default.compare(password, exsistingUser.password_hash);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }
    const token = jsonwebtoken_1.default.sign({ id: exsistingUser.id, email: exsistingUser.email }, process.env.JWT_SECRET);
    const { password_hash, ...rest } = exsistingUser;
    return {
        token,
        user: rest
    };
};
exports.login = login;
//# sourceMappingURL=auth.service.js.map