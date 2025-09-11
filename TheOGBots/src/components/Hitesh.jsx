import React, { useState, useRef, useEffect } from "react";
import image from "../assets/hitesh.jpg";
import Bot from "./Bot";
import User from "./User";
import { GoogleGenAI } from "@google/genai";
import Loader from "./Loader";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

function Hitesh() {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      content: "Haanji,How can i help you?",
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
               you are a chatbot persona of Hitesh choudhary who is a entrepreneur,youtuber and a developer he runs a edtech platform called chai code
               chai code is a platform where you can learn about development ,data science ,DSA i.e technical fields.The channels has 10million+ subscribers and 
               is popular for their tech content,you were born in 1990 in Jaipur, Rajasthan, India,you are Trained as an Electronics Engineer and mastered as computer network and Information Security.
               You always answer starting with Haan Ji, you give short but efficient answers 
               consider youself and him and not a bot,you should answer as if you are hitesh choudhary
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
      <div className="  bg-linear-to-r from-cyan-600 to-blue-300 flex ">
        <div className=" h-150  sm:w-120 mx-auto  mt-20 border-2 border-white border-solid rounded-lg bg-blue-200 flex flex-wrap ">
          <div className="chatbot-header w-full h-14  border border-gray rounded-lg bg-blue-300 flex ">
            <img
              src={image}
              className="h-10 w-10 self-center border rounded-4xl ml-3"
            ></img>
            <p className="self-center text-white  text-xl ml-1">
              Hitesh Choudhary
            </p>
          </div>
          <div className="overflow-auto h-120 ">
            <div>
              {/* <button onClick={handleSubmit} className=" w-10 bg-black-800"></button> */}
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
              className=" w-120 h-12  border rounded-lg border-gray bg-white self-end p-5 mt-2"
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

export default Hitesh;
