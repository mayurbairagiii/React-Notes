import React, { useState } from "react";
import Card from "./Components/Card";

const App = () => {
  const [input, setinput] = useState("");
  const [dets, setdets] = useState("");

  const [task, setTask] = useState([])

  let inpChangeFnc = (val) => {
    setinput(val);
  };

  let taskRender = () => {
    const copyTask = [...task]
    copyTask.push({input,dets})
    setTask(copyTask)
  }

  let removeTask = (idx) => {
    const deleteTask = [...task]
    deleteTask.splice(idx,1)
    setTask(deleteTask)
  }

  return (
    <div className="bg-gray-800 flex justify-between">
      <div className="h-screen p-10 font-bold w-1/3">
        <form
          onSubmit={function (e) {
            e.preventDefault();
            setinput("");
            setdets("");
          }}
          className="flex flex-col gap-10 "
        >
          <input
            className="bg-white text-black px-10 py-3 "
            type="text"
            placeholder="Enter Your Title"
            value={input}
            onChange={(val) => {
              inpChangeFnc(val.target.value);
            }}
          />
          <input
            className="bg-white text-black px-10 py-3 "
            type="text"
            placeholder="Enter Your Description"
            value={dets}
            onChange={(val) => {
              setdets(val.target.value);
            }}
          />
          <button onClick={()=>{
            taskRender() 
          }} className="bg-emerald-500 px-8 py-3 rounded">
            Add Notes
          </button>
        </form>
      </div>
      <div className="h-100 w-1/2 m-10 p-3 flex gap-5 flex-wrap">
        {task.map((vals,idx)=>{
          return <Card key={idx} index={idx} removeTask={removeTask} input={vals.input} dets={vals.dets}/>
        })}
      </div>
    </div>
  );
};

export default App;
