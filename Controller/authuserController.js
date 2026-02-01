import { hashpassword, passwordCheck } from "../utils/hash.js";
import { createToken } from "../utils/token.js";

import AuthUserModel from "../Model/authuserModel.js";

export const authSignUp = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const checkEmail = await AuthUserModel.userLoginModel(email);
        if (checkEmail) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await hashpassword(password);

        const createUser = await AuthUserModel.userSignupModel({
            name,
            email,
            password: hashedPassword,
            role: role || "user",
        });

        if (createUser) {
            return res.status(201).json({ message: "User created successfully" });
        }

        res.status(400).json({ message: "User not created" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export const authLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await AuthUserModel.userLoginModel(email);
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const check = await passwordCheck(password, user.password);
        if (!check) {
            return res.status(400).json({ message: "Wrong password" });
        }

        const token = createToken({
            id: user.id,
            role: user.role,
        });

        res.status(200).json({
            message: "Login successful",
            token,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
