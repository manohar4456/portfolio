export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900/30 py-8 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400 mb-4">
          © 2024 T Manohar Reddy. All rights reserved.
        </p>
        <div className="flex justify-center gap-6">
          <a href="#about" className="text-gray-400 hover:text-blue-500 transition-colors text-sm">
            About
          </a>
          <a href="#skills" className="text-gray-400 hover:text-blue-500 transition-colors text-sm">
            Skills
          </a>
          <a href="#contact" className="text-gray-400 hover:text-blue-500 transition-colors text-sm">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
