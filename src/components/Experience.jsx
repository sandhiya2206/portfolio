import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaLaptopCode,
  FaServer,
} from "react-icons/fa";

const experiences = [
  {
    icon: <FaBriefcase />,
    title: "Full Stack Developer",
    company: "Professional Experience",
    duration: "4.6 Years",
    description:
      "Developed scalable web applications using React.js, Node.js, Express.js and MySQL. Built responsive user interfaces and secure backend services.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    company: "React.js",
    duration: "UI Development",
    description:
      "Built reusable React components, integrated REST APIs, implemented Redux state management, optimized performance and responsive layouts using Tailwind CSS and Material UI.",
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    company: "Node.js",
    duration: "API Development",
    description:
      "Developed REST APIs using Express.js, implemented JWT Authentication, role-based authorization, MySQL database integration, Sequelize ORM and API optimization.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-[#120722]"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-5xl font-bold text-center"
        >
          My <span className="text-purple-500">Experience</span>
        </motion.h2>

        <div className="relative mt-20">

          {/* Vertical Line */}

          <div className="absolute left-6 top-0 bottom-0 w-1 bg-purple-700"></div>

          {experiences.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: .6, delay: index * .2 }}
              className="relative pl-20 mb-14"
            >

              {/* Circle */}

              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white text-xl shadow-lg shadow-purple-500/50">
                {item.icon}
              </div>

              <div className="bg-[#1b0c35] border border-purple-700 rounded-2xl p-8 hover:border-purple-500 transition">

                <div className="flex justify-between flex-wrap">

                  <div>

                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="text-purple-400 mt-2">
                      {item.company}
                    </p>

                  </div>

                  <span className="bg-purple-700 px-4 py-2 rounded-full text-sm mt-4 md:mt-0">
                    {item.duration}
                  </span>

                </div>

                <p className="text-gray-400 mt-6 leading-8">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;