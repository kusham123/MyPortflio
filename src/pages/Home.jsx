import React from 'react'
// import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImg from "../assets/images/main.jpg";
function Home() {
  return (
    
    // <section id="home" class="h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-center">
    //   <div>
    //     <h1 class="text-5xl font-bold mb-4">Hi, I'm Kush </h1>
    //     <p class="text-xl mb-6">Software Developer </p>
    //     <a href="#projects" class="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200">View Projects</a>
    //   </div>
    // </section>
    
<div>
    <div className="flex flex-col md:flex-row flex-1 items-center justify-between px-10 md:px-20 py-10 mt-10">


      {/* LEFT SIDE */}
      <div className="max-w-xl mt-10">
        <p className="text-2xl">Hello<span className="text-red-500">.</span></p>
        <h2 className="text-3xl mt-2">I'm <span className="font-semibold">Jensen</span></h2>
        <h1 className="text-4xl md:text-5xl font-bold mt-4">Software Developer</h1>
        <div className="flex gap-4 mt-6">
          <button className="px-6 py-3 border border-gray-400 text-gray-200 rounded-lg hover:bg-pink-400 transition">
            My Resume
          </button>
          <button className="px-6 py-3 border border-gray-400 text-gray-200 rounded-lg hover:bg-red-400 transition">
            Contact Me
          </button>
        </div>

      </div>


      {/* RIGHT SIDE IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative mt-10 md:mt-0"
      >
    <div className="absolute mt-10 inset-0 rounded-full h-32 bg-gradient-to-r from-red-900 to-red-600 blur-3xl opacity-30" />
      <img
      src={heroImg}
      alt="profile"
      className="relative z-8 w-72 md:w-76 rounded-xl"
      />
      </motion.div>
    </div>

    

    <div className="w-full bg-[#1b263b] py-4 flex justify-center gap-10 text-gray-300 text-sm mt-18">
      <span>HTML5</span>
      <span>CSS</span>
      <span>Javascript</span>
      <span>Node.js</span>
      <span>React</span>
      <span>Git</span>
      <span>Github</span>
    </div>
    
</div>

  )
}

export default Home
