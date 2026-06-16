"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginController = exports.registerController = void 0;
const auth_service_1 = require("../services/auth.service");
const registerController = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await (0, auth_service_1.register)(email, password);
        return res.status(201).json(user);
    }
    catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
exports.registerController = registerController;
const loginController = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await (0, auth_service_1.login)(email, password);
        return res.status(200).json(user);
    }
    catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
exports.loginController = loginController;
//# sourceMappingURL=auth.controller.js.map