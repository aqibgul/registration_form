"use server";

import { redirect } from "next/navigation";

export const contactAction = async (previousState, formData) => {
  const { name, email, password } = Object.fromEntries(formData.entries());

  try {
    const { name, email, password } = Object.fromEntries(formData.entries());
    console.log(name, email, password);

    // return { success: true, message: "Form submitted successfully" };
    redirect("/home");
  } catch (error) {
    // console.log("Error in form submission", error);
    if (error.message === "NEXT_REDIRECT") throw error;

    return { success: false, message: "Form submission failed" };
  }
};
