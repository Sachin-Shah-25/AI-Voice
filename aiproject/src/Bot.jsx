import "./App.css";
import { useState, useRef, useEffect } from 'react'
import BotMessage from "./BotMessage";
import UserMessage from "./UserMessage";
import axios from 'axios'
function Bot() {
    const [getUserInput, setUserInput] = useState("")
    const [getData, setData] = useState([
        { by: "bot", msg: "I am chat bot" }
    ])
    const ref = useRef(null)

    const getUserInputFun = (e) => {
        const getUserMessage = e.target.value;
        setUserInput(getUserMessage)

    }
    const sendFun = () => {
        setData(prev => [...prev, { by: "user", msg: getUserInput }])


        setTimeout(async () => {
            try {
                console.log(getUserInput)
                const data = await axios.post("http://localhost:8000/bot", { body: getUserInput })
                console.log(data.data.msg.content)

                setData(prev => [...prev, { by: "bot", msg: data.data.msg.content }])
            }
            catch (e) {
                console.log(e.message)
            }
        }, 1000)
        
        setUserInput("")
    }
    useEffect(() => {
        ref.current?.scrollIntoView({ behavior: "smooth" })
    }, [getData])
    return (
        <div className="chatbot-container">

            <div className="chatbot-header">
                <h3>AI Assistant</h3>
            </div>

            <div className="chatbot-messages">
                {
                    getData.map((det, index) => {

                        return det.by == "bot"
                            ? <BotMessage msg={det} key={det.msg.charAt(0) + index}  ></BotMessage>

                            : <UserMessage msg={det} key={det.msg.charAt(0) + index} ></UserMessage>
                    })
                }
                <div ref={ref}></div>



            </div>

            <div className="chatbot-input">
                <input value={getUserInput} onChange={(e) => getUserInputFun(e)} type="text" placeholder="Type a message..." />
                <button onClick={() => sendFun()}>Send</button>
            </div>

        </div>
    );
}

export default Bot;