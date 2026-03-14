const Navbar = () => {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
          Premium UI
        </div>
        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <span>Dashboard</span>
          <span>Builder</span>
          <span>Preview</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
