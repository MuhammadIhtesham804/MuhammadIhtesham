import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 lg:px-24 py-4 md:py-5 bg-[#F5F1EA]/90 backdrop-blur-md border-b border-[#E5E1D8]">
                <div className="max-w-[1440px] mx-auto flex justify-between items-center">
                    <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-[#1A1A1A] uppercase">
                        IHTESHAM<span className="text-[#999]">.</span>EXE
                    </Link>

                    {/* DESKTOP NAV - Bilkul original */}
                    <div className="hidden lg:flex gap-12 items-center">
                        {navLinks.map((link) => (
                            <NavLink key={link.name} to={link.path} className="relative py-2 group">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D7D7D] group-hover:text-[#1A1A1A] transition">
                                    {link.name}
                                </span>
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#1A1A1A] transition-all group-hover:w-full"></span>
                            </NavLink>
                        ))}
                        <Link
                            to="/contact"
                            className="ml-4 px-6 py-2 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-[#F5F1EA] transition rounded-sm"
                        >
                            Let's Connect
                        </Link>
                    </div>

                    <button className="lg:hidden" onClick={() => setIsOpen(true)}>
                        <Menu size={26} />
                    </button>
                </div>
            </nav>

            {/* MOBILE MENU - Original style, bas positioning sahi ki */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 z-[110] lg:hidden"
                        />

                        <motion.div
                            initial={{ y: "-100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-100%" }}
                            transition={{ duration: 0.35 }}
                            className="fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-[#F5F1EA] z-[120] shadow-xl p-6 lg:hidden overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <span className="font-bold text-base uppercase">Menu</span>
                                <X size={24} onClick={() => setIsOpen(false)} className="cursor-pointer" />
                            </div>

                            <div className="flex flex-col gap-2">
                                {navLinks.map((link) => (
                                    <NavLink
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) =>
                                            `block py-3 px-4 rounded-md font-semibold uppercase tracking-wider transition text-base sm:text-lg
                                            ${isActive ? "bg-[#1A1A1A] text-[#F5F1EA]" : "text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F1EA]"}`
                                        }
                                    >
                                        {link.name}
                                    </NavLink>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;