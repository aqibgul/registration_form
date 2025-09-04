"use client";
import { useActionState } from "react";
import { contactAction } from "./form.action";
const FormPage = () => {
  //   const actionState = useActionState();
  //   console.log(actionState);
  const [state, formAction, isPending] = useActionState(contactAction, null);
  return (
    <main className="flex min-h-screen b  flex-col items-center justify-evenly p-24">
      <h1 className=" text-2xl sm:text-4xl  font-bold">Registration Form</h1>
      <form
        className="flex flex-col 
        gap-4 w-full max-w-md hover:bg-gray-100 "
        action={formAction}
      >
        <div className="flex flex-col">
          <label htmlFor="name" className="mb-2 font-semibold">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="border-2 border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
            required
            placeholder="Enter your name"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className="mb-2 font-semibold">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="border-2 border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
            required
            placeholder="Enter your email"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password" className="mb-2 font-semibold">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="border-2 border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
            required
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          {isPending ? "submitting...." : "Register"}
        </button>
      </form>
      <section className="mt-4">
        {state && state.success && (
          <p className="text-[14px] sm:text-2xl text-green-600 font-semibold  bg-gray-100">
            {state.message}
          </p>
        )}
        {state && !state.success && (
          <p className=" text-[14px] sm:text-2xl  text-red-600 font-semibold  bg-gray-100">
            {state.message}
          </p>
        )}
      </section>
    </main>
  );
};
export default FormPage;
