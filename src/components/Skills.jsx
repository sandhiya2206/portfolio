import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiRedux,
  SiTailwindcss,
  SiPostman,
  SiGithub,
} from "react-icons/si";

const skills = [
  { icon: <FaReact />, name: "React.js" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMysql />, name: "MySQL" },
  { icon: <SiRedux />, name: "Redux" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <SiGithub />, name: "GitHub" },
  { icon: <SiPostman />, name: "Postman" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-[#090014] px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-5xl font-bold text-center"
        >
          My <span className="text-purple-500">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto">
          Technologies and tools I use to build scalable,
          responsive and modern web applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

         {skills.map((skill, index) => (
  <motion.div
    key={index}
    whileHover={{
      scale: 1.05,
      y: -5,
    }}
    className="bg-[#1b0c35] border border-purple-700 rounded-2xl p-6 hover:border-purple-500 transition"
  >
    <div className="flex items-center gap-5">
      <div className="text-5xl text-purple-400">
        {skill.icon}
      </div>

      <h3 className="text-xl font-semibold">
        {skill.name}
      </h3>
    </div>
  </motion.div>
))}

        </div>

      </div>
    </section>
  );
};

export default Skills;