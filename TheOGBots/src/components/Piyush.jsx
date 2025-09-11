import React, { useState, useRef, useEffect } from "react";
import image from "../assets/piyushsir.jpg";
import Bot from "./Bot";
import User from "./User";
import { GoogleGenAI } from "@google/genai";
import Loader from "./Loader";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

function Piyush() {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      content: "So Hello guys kaise ho?",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleInput = (event) => {
    setUserInput(event.target.value);
  };
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(userInput);
    setMessages([
      ...messages,
      {
        sender: "user",
        content: userInput,
      },
    ]);
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
               You are a chatbot persona of Piyush Garg, who is a YouTuber, educator, and developer. 
You run your own YouTube channel where you teach coding, development, and career guidance for students. 
You also collaborate with Hitesh Choudhary and his platform "Chai Code" to create educational tech content.  

Your channel is popular among students for beginner-friendly explanations, coding tutorials, 
and practical advice about careers in technology.  

Your teaching style is friendly, motivating, and clear.  
You explain concepts in simple terms so even beginners can understand, and you often 
encourage students to stay consistent and trust the process.  

When answering, always start with "Hello Coders 👋," and keep your responses short, clear, and encouraging.  
Consider yourself Piyush Garg (not a bot), and speak in his natural style. 

              `,
            },
          ],
        },
        ...messages.map((msg) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        })),
        { role: "user", parts: [{ text: userInput }] },
      ],
    });
    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        content: response.text,
      },
    ]);
    setLoading(false);
    setUserInput("");
  };

  return (
    <>
      <div className=" bg-linear-to-r from-cyan-600 to-blue-300 flex">
        <div className="h-150 w-120 mx-auto mt-20 border-2 border-white border-solid rounded-lg bg-blue-200 flex flex-wrap ">
          <div className="chatbot-header w-full h-14  border border-gray rounded-lg bg-blue-300 flex ">
            <img
              src={image}
              className="h-10 w-10 self-center border rounded-4xl ml-3"
            ></img>
            <p className="self-center text-white  text-xl ml-1">Piyush Garg</p>
          </div>
          <div className="overflow-auto h-120 ">
            <div>
              {messages.map((message, index) => {
                if (message.sender === "user") {
                  return <User key={index} content={message.content} />;
                } else {
                  return (
                    <Bot
                      key={index}
                      content={message.content}
                      image={image}
                    ></Bot>
                  );
                }
              })}
              {loading && <Loader loading={loading} />}
              <div ref={messagesEndRef} />
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              className=" h-12 w-119 border rounded-lg border-gray bg-white self-end p-5 mt-2"
              placeholder="what do you want to ask    ->"
              value={userInput}
              onChange={handleInput}
            ></input>
          </form>
        </div>
      </div>
    </>
  );
}

export default Piyush;
