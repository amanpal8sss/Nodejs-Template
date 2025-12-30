import jwt from "jsonwebtoken";
import { verifyGoogleToken } from "../middlewares/auth.js";
import { verifyGoogleAccessToken } from "../middlewares/accessTokenVerifier.js";
import * as userService from "../services/user.service.js";

export const googleAuthController = async (req, res) => {
    try {
        const { idToken, accessToken } = req.body;

        let googleUser;

        if (idToken) {
            // ✅ Mobile flow
            googleUser = await verifyGoogleToken(idToken);
        } else if (accessToken) {
            // ✅ Web flow
            googleUser = await verifyGoogleAccessToken(accessToken);
        } else {
            return res.status(400).json({ error: "No Google token provided" });
        }

        const { googleId, email, name, picture } = googleUser;

        let user = await userService.getGoogelAuthUser(googleId);
        console.log("USER SERVICE RESULT =>", user);
        if (user[0].length === 0) {
            user = await userService.createNewUserData([
                googleId,
                email,
                name,
                picture,
            ]);
        }

        const token = jwt.sign(
            {
                userId: user[0].id,
                email: user[0].email,
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(401).json({ error: "Google authentication failed" });
    }
};
