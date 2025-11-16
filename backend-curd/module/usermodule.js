import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    number: {
      type: String,
      required: true
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"], // restricts allowed values
      required: true
    }
})
// const User = mongoose.model("User", userSchema);
// export default User;

const Curd = mongoose.model("CURD",userSchema);
export default Curd
