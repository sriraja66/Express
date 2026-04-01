
const express = require("express")
const mongoose = require("mongoose")
// const cors = require("cors")

const app = express()

// app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://srirajavadivel:sriraja1234@cluster0.hogh0pd.mongodb.net/?appName=Cluster0")

.then(()=> console.log("MongoDB connected"))
.catch(err=> console.log(err)) 

const Todo_noteSchema = new mongoose.Schema({
    title: String,
    content: String
})

const Note = mongoose.model("Note", Todo_noteSchema)



app.listen(5000,()=>{
    console.log("Server running on port 5000")
})