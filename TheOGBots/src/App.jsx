import { useState } from "react";
import "./App.css";
import piyushImg from "./assets/piyushsir.jpg"
import hiteshImg from "./assets/hitesh.jpg"
import Hitesh from "./components/Hitesh.jsx";
import Piyush from "./components/Piyush.jsx";
import {BrowserRouter,Routes,Route,NavLink} from "react-router-dom";

function App() {
  return (
    <div  className=" h-screen bg-linear-to-r from-cyan-600 to-blue-300 ">
      <BrowserRouter>
      <div className="flex ">
        <NavLink to="/" className={({isActive})=>`w-30 h-30  bg-blue-200 ml-8 rounded-2xl mt-16 ${isActive? "bg-red-200 shadow-2xl ":""} `}>
          <img src={hiteshImg} className="border mt-2.5 m-auto  rounded-xl border-white h-25 w-25  "></img>
        </NavLink>
        
        <NavLink to="/piyush" className={({isActive})=>`w-30 h-30  bg-blue-200  ml-8 rounded-2xl mt-16 ${isActive? "bg-red-100 shadow-2xl":""} `}>
          <img src={piyushImg} className="border m-auto mt-2.5 rounded-xl border-white h-25 w-25"></img>
        </NavLink>
      </div>
      <Routes>
       <Route path="/" element={<Hitesh />} />
       <Route path="/piyush" element={<Piyush />} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
