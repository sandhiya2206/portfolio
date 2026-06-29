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
      className="py-20 px-4 md:px-6 bg-[#120722]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
          Contact <span className="text-purple-500">Me</span>
        </h2>

        {/* Contact Card */}

        <div className="bg-[#1b0c35] border border-purple-700 rounded-3xl p-6 md:p-10">

          <h3 className="text-3xl md:text-5xl font-bold text-center mb-12">
            Let's Connect
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Email */}

            <div className="flex items-center gap-4 overflow-hidden">

              <div className="bg-purple-700 p-4 md:p-5 rounded-full flex-shrink-0">
                <FaEnvelope className="text-white text-2xl md:text-3xl" />
              </div>

              <div className="min-w-0">
                <p className="text-gray-400 text-sm md:text-base">
                  Email
                </p>

                <p className="text-base md:text-xl break-all text-white">
                  sandhiya22062001@gmail.com
                </p>
              </div>

            </div>

            {/* Phone */}

            <div className="flex items-center gap-4">

              <div className="bg-purple-700 p-4 md:p-5 rounded-full flex-shrink-0">
                <FaPhone className="text-white text-2xl md:text-3xl" />
              </div>

              <div>
                <p className="text-gray-400 text-sm md:text-base">
                  Phone
                </p>

                <p className="text-base md:text-xl text-white">
                  6383833080
                </p>
              </div>

            </div>

            {/* Location */}

            <div className="flex items-center gap-4">

              <div className="bg-purple-700 p-4 md:p-5 rounded-full flex-shrink-0">
                <FaMapMarkerAlt className="text-white text-2xl md:text-3xl" />
              </div>

              <div>
                <p className="text-gray-400 text-sm md:text-base">
                  Location
                </p>

                <p className="text-base md:text-xl text-white">
                  Chennai, Tamil Nadu
                </p>
              </div>

            </div>

            {/* LinkedIn */}

            <div className="flex items-center gap-4 overflow-hidden">

              <div className="bg-purple-700 p-4 md:p-5 rounded-full flex-shrink-0">
                <FaLinkedin className="text-white text-2xl md:text-3xl" />
              </div>

              <div className="min-w-0">
                <p className="text-gray-400 text-sm md:text-base">
                  LinkedIn
                </p>

                <a
                  href="https://linkedin.com/in/sandhiya-palani"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 text-base md:text-xl break-all"
                >
                  linkedin.com/in/sandhiya-palani
                </a>
              </div>

            </div>

          </div>

          {/* Resume Button */}

          <div className="flex justify-center mt-12">

            <a
              href="/resume.pdf"
              download
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 px-8 py-4 rounded-full flex justify-center items-center gap-3 text-base md:text-lg font-semibold transition duration-300"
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