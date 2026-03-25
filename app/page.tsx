"use client";

import { FaMapMarkerAlt, FaBullseye,FaBirthdayCake } from "react-icons/fa";
import { FaUser} from "react-icons/fa";
import { FaUserTie, FaCode, FaTools, FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaBriefcase, FaCalendarAlt,FaDatabase, FaBug,  } from "react-icons/fa";
import { SiDocker } from "react-icons/si";
import { FaFileAlt, FaGraduationCap } from "react-icons/fa";


export default function Home() {
  const [active, setActive] = useState("about");

  const sections: any = {
about: (
  <>
    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-yellow-400">
      <FaUser /> About Me
    </h2>

    <div className="space-y-4">

      <div className="flex gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
        <FaCode className="text-yellow-400 mt-1" />
        <p className="text-gray-400">
          Tech enthusiast based in Pune, working as a Full Stack Developer.
        </p>
      </div>

      <div className="flex gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
        <FaBriefcase className="text-yellow-400 mt-1" />
        <p className="text-gray-400">
          2+ years of experience in BFSI domain at TCS across production support and frontend development.
        </p>
      </div>

      <div className="flex gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
        <FaDatabase className="text-yellow-400 mt-1" />
        <p className="text-gray-400">
          Skilled in React.js, MySQL, API integration, and debugging production systems.
        </p>
      </div>

      <div className="flex gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
        <FaTools className="text-yellow-400 mt-1" />
        <p className="text-gray-400">
          Currently building AI Full-Stack applications using FastAPI, LangChain, Docker, and AWS.
        </p>
      </div>

    </div>
  </>
),
resume: (
  <>
    {/* HEADER */}
    <h2 className="text-xl font-semibold mb-6 text-yellow-400 flex items-center gap-2">
      <FaFileAlt /> Resume
    </h2>

    <div className="space-y-6">

      {/* 🎓 EDUCATION */}
      <div className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition">
        <div className="flex items-center gap-2 mb-2 text-white font-medium">
          <FaGraduationCap className="text-yellow-400" />
          Education
        </div>
        <p className="text-gray-400 text-sm">
          2019 – 2023 • Bachelor’s Degree <br />
          Vellore Institute of Technology <br />
          GPA: 7.87 / 10.0
        </p>
      </div>

     {/* 🛠 SKILLS */}
<div className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition">
  <div className="flex items-center gap-2 mb-4 text-white font-medium">
    <FaTools className="text-yellow-400" />
    Skills
  </div>

  <div className="grid md:grid-cols-2 gap-4 text-sm">

    {/* Frontend */}
    <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
      <p className="text-yellow-400 font-medium mb-1">🎨 Frontend</p>
      <p className="text-gray-400">
        React.js, JavaScript, TypeScript, Tailwind CSS
      </p>
    </div>

    {/* Backend */}
    <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
      <p className="text-yellow-400 font-medium mb-1">⚙️ Backend</p>
      <p className="text-gray-400">
        Python, FastAPI, REST APIs
      </p>
    </div>

    {/* Databases */}
    <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
      <p className="text-yellow-400 font-medium mb-1">🗄️ Databases</p>
      <p className="text-gray-400">
        MySQL
      </p>
    </div>

    {/* Tools & Cloud */}
    <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
      <p className="text-yellow-400 font-medium mb-1">☁️ Tools & Cloud</p>
      <p className="text-gray-400">
        Git, Docker, AWS, LangChain
      </p>
    </div>

  </div>
</div>

      {/* 💼 EXPERIENCE */}
      <div className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition">
        <div className="flex items-center gap-2 mb-3 text-white font-medium">
          <FaBriefcase className="text-yellow-400" />
          Experience
        </div>

        <p className="text-gray-400 text-sm mb-3">
          Software Engineer — Tata Consultancy Services <br />
          March 2024 – Present
        </p>

        <ul className="space-y-2 text-gray-400 text-sm">

          <li className="hover:text-white transition">
            • Provided production support for BFSI applications, resolving critical issues and ensuring high availability.
          </li>

          <li className="hover:text-white transition">
            • Developed and enhanced React.js components (dashboards, forms, data views).
          </li>

          <li className="hover:text-white transition">
            • Implemented SQL queries, joins, and batch jobs for insurance and banking workflows.
          </li>

          <li className="hover:text-white transition">
            • Integrated frontend with backend APIs for real-time data updates.
          </li>

          <li className="hover:text-white transition">
            • Debugged API and data issues ensuring accurate data flow.
          </li>

          <li className="hover:text-white transition">
            • Built reusable React components improving maintainability.
          </li>

          <li className="hover:text-white transition">
            • Containerized applications using Docker.
          </li>

          <li className="hover:text-white transition">
            • Optimized frontend performance by reducing unnecessary renders and API calls.
          </li>

        </ul>
      </div>

    </div>
  </>
),

    services: (
  <>
    <h2 className="text-xl font-semibold mb-6 text-yellow-400 flex items-center gap-2">
      <FaTools /> Services
    </h2>

    <div className="grid md:grid-cols-2 gap-5">

      {[
        {
          icon: <FaCode />,
          title: "Web Development",
          desc: "Modern, scalable web apps using React & Next.js",
        },
        {
          icon: <FaDatabase />,
          title: "Data Engineering",
          desc: "Data pipelines, APIs, and backend systems",
        },
        {
          icon: <FaTools />,
          title: "AI/ML Solutions",
          desc: "LangChain, FastAPI, AI-powered apps",
        },
        {
          icon: <SiDocker />,
          title: "DevOps & Deployment",
          desc: "Docker, AWS, scalable deployments",
        },
      ].map((service, i) => (
        <div
          key={i}
          className="group p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-[1.05] transition duration-300 cursor-pointer relative overflow-hidden"
        >

          {/* Glow effect */}
          <div className="absolute inset-0 bg-yellow-400/0 group-hover:bg-yellow-400/5 transition"></div>

          {/* Icon */}
          <div className="text-2xl text-yellow-400 mb-3 group-hover:scale-125 transition">
            {service.icon}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-white group-hover:text-yellow-400 transition">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm mt-2">
            {service.desc}
          </p>

        </div>
      ))}

    </div>
  </>
),

    contact: (
  <>
    <h2 className="text-xl font-semibold mb-4 text-yellow-400 flex items-center gap-2">
      <FaEnvelope /> Contact Me
    </h2>

    <div className="bg-white/5 p-6 rounded-2xl text-center">
      <p className="text-gray-400 mb-4">
        Let’s build something amazing together 🚀
      </p>

      <button className="px-6 py-2 bg-yellow-400 text-black rounded-full hover:scale-110 transition font-medium">
        Email Me
      </button>
    </div>
  </>
),
} 
return (
  <main className="bg-black text-white min-h-screen flex flex-col md:flex-row">

    {/* LEFT PANEL */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full md:w-[30%] flex justify-center items-center p-6">

        <div className="w-full max-w-[320px] h-[88vh] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">


    

      {/* TOP SECTION */}
      <div>

        {/* Emoji Avatar */}
        <div className="text-6xl text-center mb-4">🧑‍💻</div>

        {/* NAME */}
        <h1 className="text-2xl font-semibold text-center tracking-tight">
          Pranav Mule
        </h1>

        {/* ROLE */}
        <p className="text-gray-400 text-center mt-2">
          Data Engineer | Full Stack Developer | Freelancer
        </p>

        {/* Divider */}
        <div className="h-px bg-white/10 my-6"></div>

        {/* DETAILS */}
        <div className="space-y-4 text-sm">

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-[1.03] transition cursor-pointer">
            <FaMapMarkerAlt className="text-yellow-400" />
            <span>📍 Pune, India</span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-[1.03] transition cursor-pointer">
            <FaBriefcase className="text-yellow-400" />
            <span>💼 Software Engineer @ TCS</span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-[1.03] transition cursor-pointer">
            <FaBullseye className="text-yellow-400" />
            <span>🎯 Data Engineer in progress</span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-[1.03] transition cursor-pointer">
            <FaBirthdayCake className="text-yellow-400" />
            <span>🎂 DOB: 24/09/2001</span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-[1.03] transition cursor-pointer">
            <FaEnvelope className="text-yellow-400" />
            <span>📧 mulepranav2409@gmail.com</span>
          </div>

        </div>
      </div>

      {/* BOTTOM SOCIAL ICONS */}
     <div className="flex justify-center gap-6 text-xl mt-6">

  <a
    href="https://github.com/Pranav2409"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-125 transition"
  >
    <FaGithub className="hover:text-yellow-400" />
  </a>

  <a
    href="https://www.linkedin.com/in/pranav2409/"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-125 transition"
  >
    <FaLinkedin className="hover:text-yellow-400" />
  </a>

  <a
    href="mailto:mulepranav2409@gmail.com"
    className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-125 transition"
  >
    <FaEnvelope className="hover:text-yellow-400" />
  </a>

</div>

      </div>

       </motion.div>


      {/* RIGHT PANEL */}
<div className="md:w-2/3 p-6 flex flex-col">

  {/* TABS */}
  <div className="flex gap-6 mb-6 justify-center">
    {["about", "resume", "services", "contact"].map((tab) => (
      <button
        key={tab}
        onClick={() => setActive(tab)}
        className={`capitalize px-4 py-2 transition ${
          active === tab
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-gray-400 hover:text-yellow-300"
        }`}
      >
        {tab}
      </button>
    ))}
  </div>

  {/* CONTENT BOX */}
  <motion.div
    key={active}
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4 }}
    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex-1"
  >
    {sections[active]}
  </motion.div>

</div>
      

   
  </main> 
);
}