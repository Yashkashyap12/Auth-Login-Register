import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // console.log("Authorization:", authHeader);

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    // console.log("Token:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // console.log("Decoded:", decoded);

    req.user = decoded; 
    next();

  } catch (error) {

    console.log(error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
    });

  }
};