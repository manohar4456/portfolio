export default function About() {
  return (
    <section id="about" className="py-20 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="text-blue-500 text-sm font-semibold mb-4">About Me</div>
              <h2 className="text-5xl font-bold mb-6">
                <span className="text-white">CRAFTING</span>
                <br />
                <span className="text-white">MODERN WEB</span>
                <br />
                <span className="text-white">EXPERIENCES</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                My name is Manohar and I am a Fresher. I have completed my B.Tech from Guru Nanak Institute of Technology. 
                I have good knowledge in frontend web development and am passionate about creating responsive, 
                user-friendly web applications using modern JavaScript technologies.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                <div className="text-3xl font-bold text-blue-500 mb-2">0.5Y</div>
                <div className="text-gray-400 text-sm">Learning Exp</div>
              </div>
              <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                <div className="text-3xl font-bold text-blue-500 mb-2">5+</div>
                <div className="text-gray-400 text-sm">Projects</div>
              </div>
              <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                <div className="text-3xl font-bold text-blue-500 mb-2">6+</div>
                <div className="text-gray-400 text-sm">Technologies</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-semibold text-blue-500 mb-4">My Vision</h3>
              <p className="text-gray-400 mb-6">
                Dedicated to building beautiful, fast, and accessible web applications that provide exceptional user experiences.
              </p>
              <ul className="space-y-3">
                <li className="text-gray-300 flex items-center gap-3">
                  <span className="text-blue-500">✓</span> Responsive Design
                </li>
                <li className="text-gray-300 flex items-center gap-3">
                  <span className="text-blue-500">✓</span> Performance Optimization
                </li>
                <li className="text-gray-300 flex items-center gap-3">
                  <span className="text-blue-500">✓</span> Cross-browser Compatibility
                </li>
                <li className="text-gray-300 flex items-center gap-3">
                  <span className="text-blue-500">✓</span> Clean Code Practices
                </li>
              </ul>
            </div>

            <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-semibold text-blue-500 mb-4">Education</h3>
              <div className="space-y-5 text-gray-300">
                <div>
                  <h4 className="text-xl font-semibold text-white">10th • SSC Board</h4>
                  <p className="text-gray-400">Telangana Model School — CGPA 9.3</p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">Intermediate</h4>
                  <p className="text-gray-400">Shraddha Junior College — 91%</p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">B.Tech in CSE</h4>
                  <p className="text-gray-400">Guru Nanak Institute of Technology — CGPA 7.6</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
