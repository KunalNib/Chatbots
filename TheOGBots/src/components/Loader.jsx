import { useState, CSSProperties } from "react";
import { BeatLoader } from "react-spinners";

function Loader({loading}) {
  return (
    <div className="ml-3 ">
      <BeatLoader
        color={"#3b82f6"}
        loading={loading}
        size={10}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}

export default Loader;
