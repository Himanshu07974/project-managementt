import mongoose from "mongoose";

export const connect_db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connect DB");
  } catch (err) {
    console.log("Disconnect Db",err);
  }
};
