import express from "express";
import { protect } from "../Middleware/protect.js";
import { isadmin } from "../Middleware/admin.js";
import { authSignUp, authLogin } from "../Controller/authuserController.js";

const authUserRoutes = express.Router();

authUserRoutes.post("/authsignup", authSignUp);
authUserRoutes.post("/authlogin", authLogin);

authUserRoutes.get("/profile", protect, (req, res) => {
    res.json({
        message: "Protected user profile",
        user: req.role,
    });
});

authUserRoutes.get("/adminprofile", protect, isadmin, (req, res) => {
    res.json({
        message: "Protected admin route",
        user: req.role,
    });
})

export default authUserRoutes;
