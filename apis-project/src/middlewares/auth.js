import responseHandler from "../utils/responseHandler.js";
import { api } from "../utils/env.js";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

const adminRoutes = ["/admin"];

/* ---------------- JWT AUTH ---------------- */
const auth = async (req, res, next) => {
  try {
    if (
      req.method === "POST" &&
      req.originalUrl === "/api/user/google"
    ) {
      return next();
    }
    const token = req?.headers?.authorization;
    if (!token) {
      return responseHandler.unauthorizedErrorHandler(
        res,
        0,
        "No token received."
      );
    }

    req.decodedToken = jwt.verify(
      token.split(" ")[1],
      process.env.JWT_SECRET
    );

    next();
  } catch (error) {
    console.log("token verification error:", error);
    return responseHandler.unauthorizedErrorHandler(
      res,
      0,
      "Unable to verify token"
    );
  }
};

/* ---------------- GOOGLE AUTH ---------------- */
const client = new OAuth2Client();

async function verifyGoogleToken(token) {
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: [
      process.env.GOOGLE_WEB_CLIENT_ID,
      process.env.GOOGLE_ANDROID_CLIENT_ID,
      process.env.GOOGLE_IOS_CLIENT_ID,
    ],
  });

  const payload = ticket.getPayload();

  return {
    googleId: payload.sub,
    email: payload.email,
    name: payload.name,
    picture: payload.picture,
  };
}

/* ---------------- LOCAL AUTH ---------------- */
const authLocal = async (req, res, next) => {
  req.body.isAdmin = (/true/i).test(api.isLocalAdmin);
  const token = req.headers.authorization;
  if (
    req.method === "POST" &&
    req.originalUrl === "/api/user/google"
  ) {
    return next();
  }
  if (!token) {
    return responseHandler.unauthorizedErrorHandler(
      res,
      0,
      "No token received."
    );
  }

  if (adminRoutes.includes(req.path) && req.body.isAdmin === false) {
    return responseHandler.unauthorizedErrorHandler(
      res,
      0,
      "You do not have access"
    );
  }

  next();
};

/* ---------------- SIMPLE JWT MIDDLEWARE ---------------- */
const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.sendStatus(401);
  }
};

export { auth, authLocal, verifyGoogleToken, authMiddleware };
