
import React, { useState } from "react";
import Create from "./components/Create";
import Read from "./components/Read";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [todos, settodos] = useState([
 
  ]);

  return (
    <div className="flex w-screen h-screen bg-slate-900 gap-6 p-10">
      <Create todos={todos} settodos={settodos} />
      <Read todos={todos} settodos={settodos} />
<ToastContainer
  position="top-right"
  autoClose={2000}
  hideProgressBar={false}
  closeOnClick
  pauseOnHover
  draggable
/>
    </div>
  );
};

export default App;
