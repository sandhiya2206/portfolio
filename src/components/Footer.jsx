import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#090014] border-t border-purple-800 py-8">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        {/* <div>

          <h2 className="text-3xl font-bold text-purple-400">
            Sandhiya<span className="text-white">.</span>
          </h2>

          <p className="text-gray-400 mt-3">
            Full Stack Developer
          </p>

        </div> */}
{/* 
        <div className="flex gap-6 text-3xl mt-8 md:mt-0">

          <a
            href="https://github.com/"
            target="_blank"
            className="hover:text-purple-400 duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/sandhiya-palani"
            target="_blank"
            className="hover:text-purple-400 duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:sandhiya22062001@gmail.com"
            className="hover:text-purple-400 duration-300"
          >
            <FaEnvelope />
          </a>

        </div> */}

      </div>

      <div className="text-center text-gray-500 mt-8">
        © {new Date().getFullYear()} Sandhiya Palani • All Rights Reserved
      </div>

    </footer>
  );
};

export default Footer;