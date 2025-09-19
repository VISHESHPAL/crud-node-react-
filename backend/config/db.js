import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(`${process.env.MONGO_URI}`);

    console.log("Database connected ", connect.connection.host);
  } catch (error) {
    console.log("Error in the connection ", error);
  }
};
export default connectDB
