import React from "react";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";
import { useContext } from "react";

const Read = () => { 
  const [todos, settodos]= useContext(todocontext);
  

  

  const DeleteHandler = (id) => {
    settodos(todos.filter((todo) => todo.id !== id));
    toast.error("Todo deleted", { autoClose: 2000 });
  };

  const ToggleHandler = (id) => {
    settodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  };

  return (
    <div className="w-[40%] p-10 bg-slate-800 rounded-2xl shadow-lg overflow-y-auto">
      <h2 className="text-slate-100 text-3xl font-extralight mb-6">
        Your <span className="text-emerald-400">Tasks</span>
      </h2>

      {todos.length === 0 && (
        <p className="text-slate-500">No tasks yet 🚀</p>
      )}

      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center
                     bg-slate-700 hover:bg-slate-600
                     transition rounded-xl p-4 mb-4"
        >
          <div
            onClick={() => ToggleHandler(todo.id)}
            className={`cursor-pointer text-xl ${
              todo.isCompleted
                ? "line-through text-emerald-400 opacity-80"
                : "text-slate-100"
            }`}
          >
            {todo.title}
          </div>

          <button
            onClick={() => DeleteHandler(todo.id)}
            className="text-rose-400 hover:text-rose-500 text-lg transition"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default Read;
