import express from 'express'
import cors from 'cors'
import Groq from 'groq-sdk'
import dotenv from 'dotenv'
dotenv.config()
const app = express()

const options = {
    origin: ["http://localhost:5173"]
}
app.use(express.json())
app.use(cors(options))



// app.get("/voice",(req,res)=>{

// try{
// const twiml = new VoiceResponse();

//   twiml.say("Hello! Kaise madad kar sakta hoon?");
  
//   res.type("text/xml");
//   res.send(twiml.toString());
// }
// catch(e){
// console.log(e.message)
// }

// })







const groq = new Groq({
    apiKey: process.env.GROP_API_KEY
})

app.post("/bot", async (req, res) => {
    console.log("Hi")
    const { body } = req.body
    try {

        const getMessage = req.body.getUserInput
        const message = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `
                    You are a programming instructor and you know about everything of computer programming language and give answe in 2-3 line 
                    
                    `
                },
                {
                    role: "user",
                    content: body
                }
            ],
            model: "llama-3.3-70b-versatile"
        })
        console.log(message.choices[0].message)
        return res.status(200).json({ success: true, msg: message.choices[0].message })
    }
    catch (e) {
        console.log(e.message)
        return res.status(500)
    }

});




app.listen(8000, () => {
    console.log("server Creaed")
})