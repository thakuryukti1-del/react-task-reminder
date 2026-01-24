import React, { useState } from "react";
import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";
import { useContext } from "react";

const Create = () => {
   const [todos, settodos]= useContext(todocontext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const SubmitHandler = (data) => {
    console.log(data);
    data.isCompleted = false;
    data.id = nanoid();
    const copytodos = [...todos];
    copytodos.push(data);
    settodos(copytodos);

    toast.success("Todo created",{autoClose:200});
    reset();
  };

   return (
    <div className="w-[60%] p-10 mx-auto bg-slate-800 rounded-2xl shadow-lg">
      <h1 className="text-slate-100 text-5xl font-extralight leading-tight mb-10">
        Set <span className="text-rose-500">Reminder</span> for <br /> Tasks
      </h1>

      <form onSubmit={handleSubmit(SubmitHandler)}>
        <input
          {...register("title", { required: "title can not be empty" })}
          type="text"
          placeholder="Enter task title"
          className="w-full bg-transparent border-b border-slate-600
                     text-slate-100 text-2xl font-thin
                     focus:outline-none focus:border-rose-500
                     placeholder:text-slate-500"
        />

        <small className="text-rose-400 mt-1 block">
          {errors?.title?.message}
        </small>

        <div className="mt-8">
          <button
            className="border border-rose-500 text-rose-400
                       rounded-full text-lg px-8 py-2
                       hover:bg-rose-500 hover:text-slate-900
                       transition duration-200"
          >
            Create Reminder
          </button>
        </div>
      </form>
    </div>
  );
};

export default Create;