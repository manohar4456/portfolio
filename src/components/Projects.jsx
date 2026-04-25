export default function Projects() {
  const projects = [
    {
      title: 'Todo App',
      description: 'A clean task manager with add, edit, complete, and delete features. It helps users stay organized with a simple and responsive interface.'
    },
    {
      title: 'E-commerce Website',
      description: 'A modern online store experience with product browsing, shopping cart functionality, and a polished design for showcasing items clearly.'
    },
    {
      title: 'Dice Game',
      description: 'A fun interactive game that simulates rolling dice, tracks scores, and adds game mechanics for a playful and engaging experience.'
    }
  ]

  return (
    <section id="projects" className="py-20 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">Projects</h2>
          <p className="text-gray-400 text-lg">
            A selection of projects that showcase clean code, responsive design, and interactive user experiences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className="rounded-3xl border border-gray-800 bg-white/5 p-8 shadow-xl shadow-black/10 transition hover:border-blue-500 hover:bg-white/10">
              <h3 className="text-2xl font-semibold text-white mb-4">{project.title}</h3>
              <p className="text-gray-300 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
