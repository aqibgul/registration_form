"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Home = () => {
  const router = useRouter();
  return (
    <>
      <div className="container mx-auto p-3 flex flex-col items-center gap-7">
        <h1
          className="  mt-4 
       text-2xl sm:text-4xl  font-bold"
        >
          Welcome to the Home Page
        </h1>
        <p className=" mt-2 text-lg sm:text-2xl">
          Please navigate to the Registration Form to sign up.
        </p>

        <Image src={"/react.png"} alt="home" width={300} height={300} />
        <button
          className="mt-9 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
          onClick={() => {
            router.push("/form");
          }}
        >
          Go to Registration Form
        </button>
      </div>
    </>
  );
};
export default Home;
