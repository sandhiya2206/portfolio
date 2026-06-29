import { motion } from "framer-motion";

const projects = [
  {
    title: "3D Cafe - Food Ordering Application",
    description:
      "Built a full-stack food ordering platform enabling users to browse menus, place orders, make secure online payments, and track delivery status.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MSSQL",
      "JWT",
      "Paytm",
      "Razorpay",
      "Worldline",
    ],
    responsibilities: [
      "Developed responsive UI using React.js",
      "Built REST APIs using Node.js & Express.js",
      "Integrated Paytm, Razorpay and Worldline",
      "Implemented Spintly IoT integration",
      "Managed user and order data using MSSQL",
    ],
  },

  {
    title: "Payroll Management System",
    description:
      "Developed an employee payroll management system with attendance, leave management and salary processing.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "MSSQL",
      "JWT",
    ],
    responsibilities: [
      "Attendance Management",
      "Leave Management",
      "Salary Processing",
      "JWT Authentication",
      "REST API Development",
      "Role Based Access",
    ],
  },

  {
    title: "CRM - Government Policy Management",
    description:
      "Designed and developed a CRM platform to manage government policy applications, verification and approval workflow.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
    ],
    responsibilities: [
      "Application Workflow",
      "Loan Approval",
      "3-Level User Hierarchy",
      "REST APIs",
      "Database Design",
      "Authentication",
    ],
  },

  {
    title: "Microservice Backend",
    description:
      "Worked on backend microservices architecture to improve scalability and modularity using independent services.",
    tech: [
      "Node.js",
      "Express.js",
      "Axios",
      "JWT",
      "MySQL",
    ],
    responsibilities: [
      "Microservice Architecture",
      "Axios Service Communication",
      "REST APIs",
      "Authentication",
      "Performance Optimization",
      "Database Integration",
    ],
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#090014]"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">
          My <span className="text-purple-500">Projects</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-[#1b0c35] border border-purple-700 rounded-2xl p-8 hover:border-purple-500 transition"
            >
              <h3 className="text-2xl font-bold text-purple-400">
                {project.title}
              </h3>

              <p className="text-gray-300 mt-5 leading-8">
                {project.description}
              </p>

              <h4 className="text-lg font-semibold mt-8 mb-4 text-purple-300">
                Tech Stack
              </h4>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-purple-800/40 border border-purple-600 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <h4 className="text-lg font-semibold mt-8 mb-4 text-purple-300">
                Key Responsibilities
              </h4>

              <ul className="space-y-2 text-gray-300">
                {project.responsibilities.map((item) => (
                  <li key={item}>✔ {item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;