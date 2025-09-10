import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "..";
const SECRET = process.env.SECRET || "";

export const userMiddleWare = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  } else {
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, SECRET) as { id: number };
      const user = await prisma.user.findFirst({
        where: { id: decoded.id },
        select: {
          id: true,
          name: true,
          email: true,
          password: true,
          created_at: true,
          updated_at: true,
        },
      });
      if (!user) {
        res.status(401).json({ message: "Unauthorized" });
        return;
      }
      req.user = user;
      next();
      return;
    } catch (error) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
  }
};
