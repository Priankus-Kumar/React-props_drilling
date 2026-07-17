import React, { useState } from "react";
import { useForm } from "react-hook-form";

const Form = ({ setUsers, setToggle ,setupdateData }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues:setupdateData
  });
 
  const formSubmit = (data) => {
    setUsers((prev) => [...prev, data]);
    setToggle((prev) => !prev);
    reset();
  };

  return (
    <div className="h-screen flex  items-center justify-center">
      <div className=" p-4 w-100 flex items-center justify-center">
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(formSubmit)}
        >
          <input
            {...register("name", {
              required: "Name is Required",
            })}
            type="text"
            className="border-2 border-black text-xl py-1 px-3 outline-none rounded"
            placeholder="Enter Name"
            id=""
          />
          {errors.name && (
            <p className="text-red-700">{errors.name.message} </p>
          )}
          <input
            {...register("email", {
              required: "email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            type="Email"
            className="border-2 border-black text-xl py-1 px-3 outline-none rounded"
            placeholder="Enter Email"
            id=""
          />
          {errors.email && (
            <p className="text-red-700">{errors.email.message} </p>
          )}
          <input
            {...register("mobile", {
              required: "Mobile number is required",
              minLength: {
                value: 10,
                message: "minimum 10 number rquired",
              },
              maxLength: {
                value: 10,
                message: "maximum 10 number required",
              },
            })}
            type="number"
            className="border-2 border-black text-xl py-1 px-3outline-none rounded "
            placeholder="Enter Mobile Number"
            id=""
          />
          {errors.mobile && (
            <p className="text-red-700"> {errors.mobile.message} </p>
          )}
          <input
            {...register("imageurl", {
              required: "image url is required",
            })}
            type="text"
            className="border-2 border-black text-xl py-1 px-3 "
            placeholder="Enter Image URL"
            id=""
          />
          {errors.imageurl && (
            <p className="text-red-700">{errors.imageurl.message} </p>
          )}
          <button className="bg-blue-700 text-2xl px-4 py-2 font-semibold text-white rounded-xl cursor-pointer">
            Add Card
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
