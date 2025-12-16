import UserModel from "../models/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registeruser = async ({ name, email, password }) => {
    const existEmail = await UserModel.findOne({email});
    if(existEmail){
        throw new error("User Already Exits");
    }
  const hashPassword = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    name,
    email,
    password: hashPassword,
  });

  return user;
};

export const loginUser = async ({ email, password }) => {
  const userExit = await UserModel.findOne({ email });
  if (!userExit) {
    throw new Error("Register First");
  }
  const userPassword = await bcrypt.compare(password, userExit.password);
  if (!userPassword) {
    throw new Error("Pls Enter the Correct Password");
  }
  const token = jwt.sign({id:userExit._id}, process.env.JWT_SECRET,{ expiresIn: '2h' });
  console.log(token);
  return token;
};
