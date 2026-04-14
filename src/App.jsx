import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaMedal } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

const navItems = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'achievements',
  'contact',
]

const skills = {
  Programming: ['C', 'Java', 'SQL'],
  'Embedded Systems': ['STM32', 'ESP32', 'Arduino'],
  Protocols: ['UART', 'I2C', 'SPI', 'MQTT'],
  Tools: ['AWS EC2', 'GitHub', 'Proteus'],
  Domains: ['IoT', 'Embedded Systems', 'Cloud Computing'],
  Languages: ['English', 'Tamil', 'Japanese (JLPT N5)'],
}

const projects = [
  {
    title: 'STM32 Motor Control',
    description:
      'STM32-based DC motor speed control with PWM and UART monitoring using PuTTY, improving responsiveness and control accuracy.',
    stack: ['STM32', 'PWM', 'UART', 'PuTTY'],
    featured: true,
    github: 'https://github.com/Nithya-blip/stm32-motor-control',
    problem: 'Manual motor control is inefficient for precise speed tuning.',
    solution: 'Designed PWM-driven STM32 control with UART telemetry.',
    result: 'Improved speed accuracy and real-time monitoring capability.',
  },
  {
    title: 'Smart IoT Bed',
    description:
      'Portable air-ventilated resting bed with IoT sensors for pressure and environment monitoring, plus automated airflow support.',
    stack: ['ESP32', 'Sensors', 'Healthcare IoT'],
    github: 'https://github.com/Nithya-blip/smart-iot-bed',
    problem: 'Patients with limited mobility risk pressure ulcers.',
    solution: 'Built IoT sensing and automated airflow comfort mechanism.',
    result: 'Enhanced comfort and preventive support in resting care.',
  },
  {
    title: 'IoT Environmental Data Logger',
    description:
      'ESP32-based logger for real-time environmental data collection and MQTT transmission to AWS cloud for live monitoring.',
    stack: ['ESP32', 'AWS IoT', 'MQTT'],
    github: 'https://github.com/Nithya-blip/iot-environmental-data-logger',
    problem: 'Environmental readings are often hard to monitor continuously.',
    solution: 'Created sensor pipeline with MQTT to AWS cloud.',
    result: 'Enabled real-time dashboards and cloud analytics.',
  },
]

const experience = [
  {
    role: 'Cloud Architect & Cybersecurity Intern',
    org: 'IIT Madras Research Park',
    points: [
      'Secured AWS EC2 instances',
      'Configured SSH and security groups',
      'Performed vulnerability testing',
    ],
  },
  {
    role: 'IoT & PCB Intern',
    org: 'KPRIET',
    points: [
      'Designed PCB circuits',
      'Integrated sensors',
      'Enabled real-time data transmission',
    ],
  },
  {
    role: 'Hardware Technician Intern',
    org: 'Pioneer Circuits',
    points: [
      'Built and tested motor controller circuits',
      'Performed PCB fabrication and soldering',
    ],
  },
]

const achievements = [
  'HackerRank Gold Badge in Java',
  'Solved 100+ DSA problems on LeetCode',
  'Best Poster Award and Technical Competition Winner',
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}
const MotionSection = motion.section

function App() {
  return (
    <div className="min-h-screen bg-[#05050d] text-slate-200 selection:bg-purple-500/40">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(76,29,149,0.35),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.25),transparent_40%)]" />

      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-white/10 bg-black/30 px-6 py-8 backdrop-blur-xl lg:block">
        <p className="text-xl font-semibold tracking-wide text-white">Nithya Shree C</p>
        <p className="mt-2 text-sm text-slate-300">
          Electronics and Communication <br /> Engineering Student
        </p>
        <nav className="mt-8 space-y-3 text-sm">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="block rounded-md px-3 py-2 uppercase tracking-wide text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="mx-auto w-full max-w-6xl px-5 py-8 lg:pl-72 lg:pr-10">
        <MotionSection
          id="home"
          className="glass-card mb-8 p-8 md:p-12"
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-cyan-300">Hi, I&apos;m Nithya Shree 👋</p>
          <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
            Electronics and Communication Engineering Student
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-300">
            I design smart embedded and IoT solutions that solve real-world
            problems. Passionate about microcontrollers, cloud integration, and
            hardware innovation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="primary-btn" href="#" aria-label="View Resume">
              View Resume
            </a>
            <a
              className="secondary-btn"
              href="https://github.com/Nithya-blip"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="secondary-btn"
              href="https://linkedin.com/in/nithya-shree"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </MotionSection>

        <MotionSection
          id="about"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            I am an aspiring Electronics and Communication Engineering student
            with a CGPA of 9.1, specializing in IoT and embedded systems.
          </p>
          <p className="section-text mt-4">
            I have hands-on experience working with microcontrollers like STM32
            and ESP32, and I enjoy building real-time systems that integrate
            hardware and cloud technologies.
          </p>
          <p className="section-text mt-4">
            My interests include embedded programming, IoT system design, and
            cloud-based monitoring systems. I am always eager to learn and
            solve practical engineering challenges.
          </p>
          <p className="section-text mt-4">
            Interested in automation systems, motor control, and smart sensing
            technologies used in industrial and building solutions.
          </p>
          <p className="section-text mt-4">
            Career Objective: To begin my career as an Electronics and
            Communication Engineer in a reputed organization like KONE, applying
            my knowledge in embedded systems, IoT, and hardware design to build
            reliable and efficient solutions.
          </p>
        </MotionSection>

        <MotionSection
          id="skills"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="section-title">Skills</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="glass-card p-5">
                <h3 className="text-lg font-semibold text-purple-300">{category}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection
          id="projects"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                {project.featured && (
                  <p className="mb-2 inline-block rounded-full bg-purple-500/20 px-3 py-1 text-xs text-purple-200">
                    Featured Project
                  </p>
                )}
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
                <div className="mt-4 space-y-1 text-xs text-slate-300">
                  <p>
                    <span className="font-semibold text-slate-100">Problem:</span>{' '}
                    {project.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-100">Solution:</span>{' '}
                    {project.solution}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-100">Result:</span>{' '}
                    {project.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </MotionSection>

        <MotionSection
          id="experience"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="section-title">Experience / Internships</h2>
          <div className="space-y-4">
            {experience.map((item) => (
              <div key={item.role} className="glass-card p-6">
                <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-sm text-cyan-300">{item.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection
          id="achievements"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="section-title">Achievements</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {achievements.map((item) => (
              <div key={item} className="glass-card flex items-center gap-3 p-4">
                <FaMedal className="text-yellow-300" />
                <p className="text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection
          id="contact"
          className="section-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="section-title">Contact</h2>
          <div className="glass-card p-6">
            <a
              href="mailto:shreenithya673@gmail.com"
              className="mb-4 flex items-center gap-3 text-slate-200 hover:text-white"
            >
              <FaEnvelope />
              shreenithya673@gmail.com
            </a>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/Nithya-blip"
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/nithya-shree"
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="https://leetcode.com/u/nithya142005/"
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                <SiLeetcode /> LeetCode
              </a>
            </div>
          </div>
        </MotionSection>
      </main>
    </div>
  )
}

export default App
