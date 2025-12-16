import jwt from "jsonwebtoken";
export const authMiddleWare = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).send({
        message: "Token Missing",
      });
    }
    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(401).send({ message: "Token Expired" });
      }
      req.user = user;
      next();
    });
  } catch (error) {
    res.status(401).send({
      message: error.message,
    });
  }
};
