import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-[#0C2340] py-8 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-extrabold tracking-tight">
              Crave <span className="text-[#ff5733]">Corner</span>
            </h3>
            <p className="mt-1 text-sm text-slate-300">Crave. Savor. Repeat.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <Link to="/Home" className="transition-colors hover:text-white">
              Main Menu
            </Link>
            <Link to="/Desserts" className="transition-colors hover:text-white">
              Desserts
            </Link>
            <Link to="/Home/Cart" className="transition-colors hover:text-white">
              My Orders
            </Link>
            <Link to="/Home/Support" className="transition-colors hover:text-white">
              Support
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-700/80 pt-5 text-xs text-slate-400 sm:flex-row">
          <span>© {new Date().getFullYear()} Crave Corner. All Rights Reserved.</span>
          <span>Freshly prepared for your table</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
