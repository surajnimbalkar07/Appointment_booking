import express from "express";
import cors from "cors";
import { Appointment } from "./model/appointment.model.js";
import connectDB from "./db.js";
const app = express();

app.use(express.json());

app.use(cors({
   origin: "http://localhost:5173"
}));

app.post("/appointment", async (req,res)=>{
   try {
      const appointmentData = await Appointment.create(req.body)

      res.status(201).json({
         message:"Appointment created successfully",
         appointmentData
      })
   } catch (error) {
      console.log(error)
      res.status(500).json({
         message:"Error creating appointment"
      })
   }
})

app.get("/getallAppointment", async (req,res)=>{
   try {
      const appointments = await Appointment.find()

      res.status(200).json({
         message:"All appointments fetched",
         appointments
      })
   } catch (error) {
      console.log(error)
      res.status(500).json({
         message:"Error fetching appointments"
      })
   }
})

app.delete("/deleteAppointment/:id", async (req, res) => {
   try {

      const appointment = await Appointment.findByIdAndDelete(req.params.id)

      if(!appointment){
         return res.status(404).json({
            message: "Appointment not found"
         })
      }

      res.status(200).json({
         message: "Appointment deleted successfully"
      })

   } catch (error) {
      console.log(error)
      res.status(500).json({
         message: "Error deleting appointment"
      })
   }
})

app.get("/",(req,res)=>{
    res.send("connected")
})

connectDB().then(()=>{
    app.listen(5000,()=>{
        console.log(`app is listening to 5000`);
    })


}).catch((error)=>{
  console.log("database connection error: ",error);
  
})


app.on("error", (error) => {
  console.log("Server error:", error);
});
