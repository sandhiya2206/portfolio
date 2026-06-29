import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiExpress,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";

const About = () => {
  const skills = [
    { icon: <FaReact />, name: "React" },
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiExpress />, name: "Express" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <FaDatabase />, name: "MSSQL" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <FaGitAlt />, name: "Git" },
  ];

  return (
    <section
      id="about"
      className="py-28 px-6 bg-[#120722]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.7}}
          className="text-5xl font-bold text-center"
        >
          Who <span className="text-purple-500">Am I?</span>
        </motion.h2>

        <motion.p
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{delay:.2}}
          className="text-center text-gray-400 mt-10 leading-9 max-w-4xl mx-auto"
        >
          I am a Full Stack Developer with 4.6 years of professional
          experience in designing and developing scalable web
          applications using React.js, JavaScript, Node.js,
          Express.js, MySQL and REST APIs.

          I enjoy creating beautiful user interfaces,
          optimizing application performance,
          building secure authentication systems,
          integrating third-party APIs,
          and solving complex business problems through code.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 mt-20">

          <div>

            <h3 className="text-3xl font-bold mb-8 text-purple-400">
              Experience
            </h3>

            <div className="space-y-5">

              <div className="bg-[#1c1035] rounded-xl p-6 border border-purple-800">
                <h4 className="font-bold text-xl">
                  Full Stack Developer
                </h4>

                <p className="text-gray-400 mt-2">
                  4.6 Years Experience
                </p>
              </div>

              <div className="bg-[#1c1035] rounded-xl p-6 border border-purple-800">
                <h4 className="font-bold text-xl">
                  Frontend
                </h4>

                <p className="text-gray-400 mt-2">
                  React.js, Redux, Tailwind,
                  Material UI, JavaScript
                </p>
              </div>

              <div className="bg-[#1c1035] rounded-xl p-6 border border-purple-800">
                <h4 className="font-bold text-xl">
                  Backend
                </h4>

                <p className="text-gray-400 mt-2">
                  Node.js, Express.js,
                  REST APIs,
                  JWT Authentication,
                  MySQL,
                  MSSQL
                </p>
              </div>

            </div>

          </div>

          <div>

            <h3 className="text-3xl font-bold mb-8 text-purple-400">
              Technologies
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              {skills.map((skill, index) => (

                <motion.div
                  whileHover={{scale:1.1}}
                  key={index}
                  className="bg-[#1b0c35] rounded-xl p-6 border border-purple-700 text-center hover:border-purple-500 transition"
                >

                  <div className="text-5xl text-purple-400 mb-3 flex justify-center">
                    {skill.icon}
                  </div>

                  <p>{skill.name}</p>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;