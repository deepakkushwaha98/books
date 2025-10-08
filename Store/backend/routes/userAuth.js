import jwt from "jsonwebtoken";

const AuthenticationToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
   if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing or invalid" });
    }
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication token is required" });
  }

  jwt.verify(token, "bookStore123", (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token expired, please sign in" });
    }
   
    req.id = decoded.id;
    req.role = decoded.role;
    next();
  });
};

export default AuthenticationToken;
