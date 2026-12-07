import express from "express";
import cors from "cors";

const app = express();
const PORT = 3800;
app.get("/" ,(req , res)=> {
    res.send("backend is working")
});

app.listen(PORT,()=>{
    console.log("Server is running on port 3800");
    
})