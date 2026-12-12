const Footer = () => {
  return (
    <footer className="bg-[#1E3A8A] text-white py-8 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4 tracking-tight">Abeera Ejaz.</h2>
        <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto">
          Computer Science Student | AI/ML & Geospatial Research Enthusiast
        </p>
        <div className="border-t border-blue-800 pt-6">
          <p className="text-blue-300 text-xs">
            &copy; {new Date().getFullYear()} Abeera Ejaz. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;