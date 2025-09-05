import React from "react";
import userImg from "../assets/User.png"
function User({content}) {
  return (
    <div className="w-120 flex m-3 justify-end">
      <p className="mt-1 ml-3 bg-white p-2 border border-blue-400 rounded-lg ">
        {content}
      </p>
      <img src={userImg} className="h-8 w-8 border rounded-4xl mt-1 ml-2"></img>
    </div>
  );
}

export default User;
