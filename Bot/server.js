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



app.post("/voice", (req, res) => {

    try {
        const twiml = new VoiceResponse();

        twiml.say("Hello! Kaise madad kar sakta hoon?");

        res.type("text/xml");
        res.send(twiml.toString());
    }
    catch (e) {
        console.log(e.message)
    }

})


app.listen(8000, () => {
    console.log("server Creaed")
})