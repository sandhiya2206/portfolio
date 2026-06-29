import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-8 pt-28 bg-gradient-to-b from-[#0d031c] via-[#14062d] to-[#090014]"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-purple-400 text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-black leading-tight">
            Sandhiya Palani
          </h1>

          <h2 className="mt-6 text-3xl font-semibold text-gray-300">
            Full Stack Developer
          </h2>

          <p className="mt-8 text-gray-400 leading-8 max-w-xl">
            Full Stack Developer with 4.6 years of experience
            in React.js, JavaScript, Node.js, Express.js,
            MySQL and REST APIs.
            Passionate about building scalable web applications
            with modern technologies.
          </p>

          {/* <div className="mt-10 flex gap-5 flex-wrap">

            <a
              href="/resume.pdf"
              className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-full flex items-center gap-3 duration-300"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/"
              className="border border-purple-500 px-8 py-4 rounded-full hover:bg-purple-700 duration-300 flex items-center gap-3"
            >
              <FaGithub />
              Github
            </a>

            <a
              href="https://linkedin.com"
              className="border border-purple-500 px-8 py-4 rounded-full hover:bg-purple-700 duration-300 flex items-center gap-3"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div> */}
        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="relative">

            <div className="absolute inset-0 rounded-full blur-3xl bg-purple-700 opacity-60 animate-pulse"></div>

           <img
  src={profile}
  alt="Sandhiya"
  className="relative w-80 h-80 rounded-full object-cover border-8 border-purple-500 shadow-[0_0_80px_#9333ea] scale-110"
  style={{
    objectPosition: "center 15%",
  }}
/>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;