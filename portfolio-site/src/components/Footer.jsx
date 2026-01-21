const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Larry Kubende. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             {/* Add social links here if available */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
