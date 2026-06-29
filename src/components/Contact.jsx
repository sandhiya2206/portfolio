import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-[#120722]"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Contact <span className="text-purple-500">Me</span>
        </h2>

        {/* Full Width Card */}

        <div className="bg-[#1b0c35] border border-purple-700 rounded-3xl p-10">

          <h3 className="text-4xl font-bold mb-12 text-center">
            Let's Connect
          </h3>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="flex items-center gap-5">

              <div className="bg-purple-700 p-5 rounded-full">
                <FaEnvelope size={28} />
              </div>

              <div>
                <p className="text-gray-400">Email</p>
                <p className="text-xl">
                  sandhiya22062001@gmail.com
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5">

              <div className="bg-purple-700 p-5 rounded-full">
                <FaPhone size={28} />
              </div>

              <div>
                <p className="text-gray-400">Phone</p>
                <p className="text-xl">
                  6383833080
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5">

              <div className="bg-purple-700 p-5 rounded-full">
                <FaMapMarkerAlt size={28} />
              </div>

              <div>
                <p className="text-gray-400">Location</p>
                <p className="text-xl">
                  Chennai, Tamil Nadu
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5">

              <div className="bg-purple-700 p-5 rounded-full">
                <FaLinkedin size={28} />
              </div>

              <div>
                <p className="text-gray-400">LinkedIn</p>

                <a
                  href="https://linkedin.com/in/sandhiya-palani"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 text-xl"
                >
                  linkedin.com/in/sandhiya-palani
                </a>

              </div>

            </div>

          </div>

          {/* Resume Button */}

          <div className="flex justify-center mt-14">

            <a
              href="/resume.pdf"
              download
              className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-full flex items-center gap-3 text-lg font-semibold transition"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;