import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Story", href: "#story" },
    { label: "What is DGM?", href: "#what" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Utilities", href: "#utilities" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Community", href: "#community" },
  ];

  return (
    <header 
    id="header"
    className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-lg shadow-primary/40 group-hover:shadow-primary/70 transition-shadow duration-300">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F524e18abfc35411cb653bfde90ff0393%2Fd9969fe7a8cc449ebfd0f20dd4a61fd0?format=webp&width=800"
                alt="DOGEMEAT Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-lg font-black text-primary tracking-wider">
                DOGEMEAT
              </span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest">
                Let Him Cook
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:shadow-lg hover:shadow-primary/50 hover:scale-105 transition-all duration-300">
              Launch App
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-card rounded-lg transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-primary/20">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-card rounded-lg transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
            <button className="w-full mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
              Launch App
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
