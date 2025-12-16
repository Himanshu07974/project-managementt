import { loginUser, registeruser } from "../services/auth.service.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await registeruser({
      name,
      email,
      password,
    });
    res.status(200).send({
      message: "User Signed Up",
      success: true,
      user,
    });
  } catch (err) {
    console.log(err);
    res.status(400).send({
      message: err.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    const user = await loginUser({
      email,
      password,
    });
    res.status(200).send({
      success: true,
      message: "Logged in",
      token: user,
    });
  } catch (err) {
    res.status(400).send({
      message: err.message,
    });
  }
};
