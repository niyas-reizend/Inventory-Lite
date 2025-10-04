import app from "./app";
import { connectDB } from "./database/connectDB";

const PORT = 4000;
const startServer = async()=>{
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Server running in http://localhost:${PORT}`);
    });
};

startServer();
