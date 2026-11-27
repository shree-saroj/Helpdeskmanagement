import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is not configured");
}

export function createToken(payload: {
  userId: string;
  role: "CUSTOMER" | "SUPPORT_STAFF";
}) {
  return jwt.sign(payload, secret!, {
    expiresIn: "1h",
    algorithm: "HS256",
  });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, secret!, {
      algorithms: ["HS256"],
    });
  } catch {
    return null;
  }
}
