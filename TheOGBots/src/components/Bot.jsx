import React from "react";
import hitesh from "../assets/hitesh.jpg";
function Bot({content,image}) {
  return (
    <>
      <div className="w-100 flex m-3 ">
        <img src={image} className="h-8 w-8 border rounded-4xl"></img>
        <p className="mt-1 ml-3 bg-yellow-100 p-2 border border-blue-400 rounded-lg">
          {content}
        </p>
      </div>
    </>
  );
}

export default Bot;
