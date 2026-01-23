import React from "react";

const Card = (props) => {
  
  return (
    <div>
      <div className="card h-60 w-50 bg-white rounded-xl p-5 relative">
        <h1 className="text-2xl font-bold">{props.input}</h1>
        <p className="mt-3 font-semibold">{props.dets}</p>
        <button
          onClick={() => {
            props.removeTask(props.index)
          }}
          className="bg-red-700 active:scale-98 px-6 py-2 rounded-xl w-40 text-white font-bold  absolute bottom-3 "
        >
          DELETE
        </button>
      </div>
    </div>
  );
};

export default Card;
