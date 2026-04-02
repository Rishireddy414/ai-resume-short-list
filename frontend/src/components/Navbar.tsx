function Navbar() {
  return (
    <nav className="relative z-10 flex flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
      <div className="text-3xl tracking-tight text-foreground" style={{ fontFamily: "var(--font-display)" }}>
        Velorah<sup className="text-xs">®</sup>
      </div>
      

      <div>
        <button className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground hover:scale-[1.03] transition-transform duration-300 cursor-pointer">
          Begin Journey
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
