import { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react'
import {
    Menu,
    X,
} from "lucide-react";
const Navbar = () => {
    const [showMenuItems, setShowMenuItems] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navLinks = [
        { name: "Explore", path: "/" },
        { name: "Become a Host", path: "/" },
        { name: "Help", path: "/" },
    ];
    
    const toggleMenu = () => {
        if (!isMenuOpen) {
            setShowMenuItems(false);
        }

        setIsMenuOpen(!isMenuOpen);
    };
    return (
        <nav className="relative z-50 flex justify-between items-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-32 py-4">
            <h1 className="text-[#f64e11] font-heading font-bold text-2xl sm:text-3xl">
                Wanderlust
            </h1>

            <div className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-10 font-body font-medium">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className="whitespace-nowrap hover:text-[#f64e11] transition"
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>

            <div className="hidden md:block">
                <button className="px-5 py-2 rounded-3xl font-bold bg-[#f64e11] text-white font-body cursor-pointer hover:bg-[#d9430d] active:scale-95 transition">
                    Sign In
                </button>
            </div>

            <button
                className="md:hidden text-[#f64e11]"
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
            >
                {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

            {isMenuOpen && (
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    onAnimationComplete={() => setShowMenuItems(true)}
                    className="absolute top-full left-0 w-full z-50 overflow-hidden bg-[#F9ECE2] shadow-lg px-6 py-5 flex flex-col gap-5 md:hidden"
                >
                    <div
                        className={`flex flex-col gap-5 transition-opacity duration-200 ${showMenuItems
                            ? "opacity-100"
                            : "opacity-0 pointer-events-none"
                            }`}
                    >
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="font-body font-medium hover:text-[#f64e11]"
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <button className="w-full py-2 rounded-3xl font-bold bg-[#f64e11] text-white active:scale-95">
                            Sign In
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
    )
}

export default Navbar