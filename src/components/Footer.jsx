function Footer() {
  return (
    <footer className="bg-[#040712] border-t border-gray-800 py-6">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left Text */}
        <p className="text-gray-400 text-sm">
          © 2024 <span className="text-purple-400">Harsh-Chauhan</span>. All
          rights reserved.
        </p>

        {/* Right Text */}
        <p className="text-gray-400 text-sm">
          Crafted with <span className="text-red-500">❤️</span> using MERN Stack
          by Harsh
        </p>
      </div>
    </footer>
  );
}
export default Footer;
