"use server";

export const contactAction = async (previousState, formData) => {
  try {
    const { name, email, password } = Object.fromEntries(formData.entries());
    console.log(name, email, password);
    return { success: true, message: "Form submitted successfully" };
  } catch (error) {
    console.log("Error in form submission", error);
    return { success: false, message: "Form submission failed" };
  }
};
