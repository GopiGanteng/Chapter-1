"use client";
import Image from "next/image";
import { useState } from "react";



export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);

  };
  const handleClose = () => {

    setTimeout(() => setIsOpen(false), 300);
  };

  return (
    <div>
      <nav>

        {/* Navigation Bar */}

        <div className="mx-auto w-full flex items-center justify-between  bg-blue-200 w-full px-6 py-1">
          <a href="#" className="w-20 ml-35">
            <img src="img/dlet.png" />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:inline space-x-13 font-semibold mx-auto text-black flex  ">
            <a href="#" className="hover:text-amber-300 text-amber-400">Profile</a>
            <a href="#" className="hover:text-red-500">Image</a>
            <a href="#" className="hover:text-red-500">Blog</a>
            <a href="#" className="hover:text-red-500">Portofolio</a>
            <a href="#" className="hover:text-red-500">Contact</a>
          </div>
          <div className="ml-10">

          </div>
          <button className="hidden md:inline bg-black text-white px-5 py-2 text-justify mx-auto">Get Started</button>
          <button
            onClick={handleOpen}
            className="md:hidden absolute right-6 top-5"
            style={{ display: isOpen ? "none" : "block" }}
            aria-label="Open menu"
          >

            <Image
              className="md:hidden w-8 h-8"
              src="/img/Hamburger.png"
              alt="Menu Icon"
              width={100}
              height={100}
            />

          </button>
        </div>
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-30">
            <div
              className={`
                absolute left-0 right-0 top-0 mx-auto px-6 py-5 bg-white shadow-md flex flex-col
                transition-opacity duration-300
                
              `}
              style={{ maxWidth: 400 }}
            >
              <button
                className="self-end mb-4"
                onClick={handleClose}
                aria-label="Close menu"
              >
                <Image
                  src="img/dlet.png"
                  alt=""
                  width={32}
                  height={32}
                />
              </button>
              <a href="#" className="hover:text-red-500 py-2">Pricing</a>
              <a href="#" className="hover:text-red-500 py-2">Product</a>
              <a href="#" className="hover:text-red-500 py-2">About</a>
              <a href="#" className="hover:text-red-500 py-2">Career</a>
              <a href="#" className="hover:text-red-500 py-2">Community</a>
              <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded-3xl">Create Account</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative w-full bg-cover bg-center flex items-center py-25" >
        <div className="container mx-20 px-6 flex flex-col md:flex-row items-center justify-between ">

          {/* Left Content */}
          <div className="md:w-3/6 text-center md:text-left ml-25 ">
            <h1 className="text-4xl font-bold text-black">Hi! I'm Ameli Nimbrus</h1>
            <h2 className="text-amber-300 text-3xl font-bold mb-5">UI/UX Designer</h2>
            <p className="text-gray-600 mb-5 text-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora atque nam blanditiis repellendus porro minima.
            </p>

            {/* Info Cards */}
            <div className="flex justify-center md:justify-start gap-8 py-6">
              <div className="text-center text-gray-700">
                <h4 className="font-bold text-gray-900 text-left">Help:</h4>
                <p>Lorem ipsum dolor sit amet</p>
              </div>
              <div className="text-center text-gray-700 text-left">
                <h4 className="font-bold text-gray-900">Me:</h4>
                <p>Lorem ipsum dolor sit amet</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="hidden md:flex space-x-4">
              <button className="bg-yellow-500 text-white px-8 py-2 rounded-lg">Masuk</button>
              <button className="bg-black text-white px-8 py-2 rounded-lg">Daftar</button>
            </div>
          </div>
          <div className="md:w-3/8 mt-6 md:mt-0">
            <img width="520" height="520" className="" src="img/dtll.png" alt="" />
          </div>
        </div>
      </section>
      <div className="flex px-10 justify-around">
        <button className="px-15 bg-gray-200 shadow-md flex justify-between text-black gap-8 items-center py-4 rounded-lg font-bold hover:shadow-2xl transition">
          <div className="w-[25px] h-[25px] rounded-full bg-black"></div>
          <div className="flex flex-col">
            UI/UX Desainger <div>oke leek</div>
          </div>
          <h1>v</h1>
        </button>
        <button className="px-15 bg-gray-200 shadow-md flex justify-between text-black gap-8 items-center py-4 rounded-lg font-bold hover:shadow-2xl transition">
          <div className="w-[25px] h-[25px] rounded-full bg-black"></div>
          <div className="flex flex-col">
            UI/UX Desainger <div>oke leek</div>
          </div>
          <h1>v</h1>
        </button>
        <button className="px-15 bg-gray-200 shadow-md flex justify-between text-black gap-8 items-center py-4 rounded-lg font-bold hover:shadow-2xl transition">
          <div className="w-[25px] h-[25px] rounded-full bg-black"></div>
          <div className="flex flex-col">
            UI/UX Desainger <div>oke leek</div>
          </div>
          <h1>v</h1>
        </button>
      </div>
      <section className="relative w-full py-50 bg-cover bg-center flex items-center" >
        <div className="container mx-20 px-6 flex flex-col md:flex-row items-center justify-between ">

          {/* Left Content */}
          <div className="flex md:w-3/6 items-center ml-80">
            <div className="w-1/3">
              <img src="img/wal.png" className="w-32 md:w-100 lg:w-100" />
            </div>

            <div className="w-2/3 ml-5">
              <h2 className="text-black text-3xl font-bold mb-5"> Need creativ design? <br /> I Can help you </h2>
              <p className="text-gray-600 mb-5 text-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora atque nam blanditiis repellendus porro minima.
              </p>
              <p className="text-black mb-5 text-1xl font-bold">
                You can follow me
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Left Content */}
      <div className="flex">
        <div className="w-3/6">
          <div className="md:w-3/6 w-3/6 text-center md:text-left ml-25 ">
            <h1 className="text-3xl font-bold text-black">what my desing</h1>
            <h2 className="text-black text-3xl font-bold mb-5">Skills include</h2>
            <p className="text-gray-600 mb-5 text-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora atque nam blanditiis repellendus porro minima.
            </p>
          </div>

          <div className="flex items-center gap-2 ml-25">
            <div className="w-[50%] bg-gray-200 rounded-full h-1.5 mb-4 dark:bg-gray-700">
              <div className="bg-blue-600 h-1.5 rounded-full dark:bg-blue-500" style={{ width: "25%" }}></div>
            </div>
            <h4 className="text-black text-md font-bold mb-5">80</h4>
          </div>
          <div className="flex items-center gap-2 ml-25">
            <div className="w-[50%] bg-gray-200 rounded-full h-1.5 mb-4 dark:bg-gray-700">
              <div className="bg-blue-600 h-1.5 rounded-full dark:bg-blue-500" style={{ width: "25%" }}></div>
            </div>
            <h4 className="text-black text-md font-bold mb-5">80</h4>
          </div>
          <div className="flex items-center gap-2 ml-25">
            <div className="w-[50%] bg-gray-200 rounded-full h-1.5 mb-4 dark:bg-gray-700">
              <div className="bg-blue-600 h-1.5 rounded-full dark:bg-blue-500" style={{ width: "25%" }}></div>
            </div>
            <h4 className="text-black text-md font-bold mb-5">80</h4>
          </div>
          <div className="flex items-center gap-2 ml-25">
            <div className="w-[50%] bg-gray-200 rounded-full h-1.5 mb-4 dark:bg-gray-700">
              <div className="bg-blue-600 h-1.5 rounded-full dark:bg-blue-500" style={{ width: "25%" }}></div>
            </div>
            <h4 className="text-black text-md font-bold mb-5">80</h4>
          </div>
        </div>
        <div className="w-3/6 px-6">
          <div className="flex gap-5">
            <div className="w-3/6 flex flex-col gap-5">
              <div className="border border-black bg-gray-400 shadow-md px-4 py-4 gap-5 flex items-center flex-col">
                <div className="rounded-full w-25 h-25 bg-black"></div>
                <h1 className="text-md font-bold text-black text-center">UI/UX Design</h1>
              </div>
              <div className="border border-black bg-gray-400 shadow-md px-4 py-4 gap-5 flex items-center flex-col">
                <div className="rounded-full w-25 h-25 bg-black"></div>
                <h1 className="text-md font-bold text-black text-center">UI/UX Design</h1>
              </div>
            </div>
            <div className="w-3/6 mt-3 flex flex-col gap-5">
              <div className="border border-black bg-gray-400 shadow-md px-4 py-4 gap-5 flex items-center flex-col">
                <div className="rounded-full w-25 h-25 bg-black"></div>
                <h1 className="text-md font-bold text-black text-center">UI/UX Design</h1>
              </div>
              <div className="border border-black bg-gray-400 shadow-md px-4 py-4 gap-5 flex items-center flex-col">
                <div className="rounded-full w-25 h-25 bg-black"></div>
                <h1 className="text-md font-bold text-black text-center">UI/UX Design</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}