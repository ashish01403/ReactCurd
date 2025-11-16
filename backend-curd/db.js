// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI, {
//       // optional (mongoose 8+ manages defaults automatically)
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     console.log("✅ MongoDB Connected Successfully");
//   } catch (error) {
//     console.error("❌ MongoDB Connection Failed:", error.message);
//     process.exit(1); // Stop the app if DB fails
//   }
// };

// export default connectDB;


import mongoose  from "mongoose";

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected to momgo");
    }
    catch (error) {
        console.log(error);
        process.exit();  
    }
}

export default connectDB;