export default function Skills() {
  const skills = [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 88 },
    { name: 'Next.js', level: 75 },
    { name: 'Tailwind CSS', level: 82 },
  ]

  return (
    <section id="skills" className="py-20 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-blue-500 text-sm font-semibold mb-4">Tech Stack</div>
          <h2 className="text-5xl font-bold">
            <span className="text-white">Mastered Tools & Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-all hover:translate-y-[-4px]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
                <span className="text-blue-500 font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full transition-all"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-8 rounded-lg border border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-6">Familiar Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {['Git', 'GitHub', 'VS Code', 'Figma', 'REST APIs', 'npm', 'Webpack', 'Babel'].map((tech, index) => (
              <span key={index} className="bg-gray-900/50 text-blue-400 px-4 py-2 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
