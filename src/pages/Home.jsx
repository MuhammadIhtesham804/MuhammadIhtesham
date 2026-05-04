"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiNextdotjs, SiTailwindcss, SiJavascript } from "react-icons/si";

const skills = [
    { title: "React Expertise", desc: "Building scalable, component-driven architectures with high performance.", icon: <SiReact /> },
    { title: "Next.js Power", desc: "SSR, routing, and optimized apps using modern Next.js architecture.", icon: <SiNextdotjs /> },
    { title: "UI Precision", desc: "Pixel-perfect responsive UI using Tailwind and modern design systems.", icon: <SiTailwindcss /> },
    { title: "JS Mastery", desc: "Deep understanding of JavaScript for building dynamic applications.", icon: <SiJavascript /> },
];

const services = [
    { title: "React Apps", desc: "Dynamic and scalable applications using component-based architecture.", icon: <SiReact /> },
    { title: "Next.js Sites", desc: "High-performance websites with SSR, routing, and optimization.", icon: <SiNextdotjs /> },
    { title: "Tailwind Design", desc: "Modern UI systems with clean, responsive, utility-first styling.", icon: <SiTailwindcss /> },
];

const Home = () => {
    const text = "FRONT-END DEVELOPER";
    const [loopKey, setLoopKey] = useState(0);

    useEffect(() => {
        const totalDuration = (text.length * 0.1 + 3) * 1000;
        const interval = setInterval(() => { setLoopKey(prev => prev + 1); }, totalDuration);
        return () => clearInterval(interval);
    }, [text.length]);

    const sentence = { hidden: { opacity: 1 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
    const letter = { hidden: { opacity: 0, display: "none" }, visible: { opacity: 1, display: "inline-block" } };

    return (
        <div className="bg-[#EBE3D5] font-['Plus_Jakarta_Sans'] cursor-default">
            {/* SIRF YAHI EK CHEEZ ADD KI HAI - navbar ko avoid karne ke liye padding-top */}
            <div className="pt-[72px] md:pt-[80px]">
                
                {/* ================= HERO SECTION (BILKUL ORIGINAL) ================= */}
                <section id="home" className="min-h-screen flex items-center pt-32 pb-20 px-6 lg:px-32 overflow-hidden relative">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center w-full z-10 gap-16">
                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-3 mb-10">
                                <span className="h-[1px] w-10 bg-[#1A1A1A]"></span>
                                <motion.h4 key={loopKey} variants={sentence} initial="hidden" animate="visible" className="reflected-text cursor-pointer">
                                    {text.split("").map((char, index) => (
                                        <motion.span key={index} variants={letter}>{char === " " ? "\u00A0" : char}</motion.span>
                                    ))}
                                </motion.h4>
                            </div>

                            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-[#1A1A1A] text-[4.5rem] md:text-[6rem] lg:text-[7.5rem] font-extrabold leading-[0.95] mb-10 tracking-tighter">
                                Coding <br /><span className="text-white cursor-pointer" style={{ WebkitTextStroke: '1.5px #1A1A1A' }}>Seamless</span> <br />Realities.
                            </motion.h1>

                            <div className="flex flex-wrap gap-4 mb-12">
                                <motion.a href="#" whileHover={{ scale: 1.1, backgroundColor: "#1A1A1A", color: "#EBE3D5" }} className="social-pill cursor-pointer"><i className="fab fa-github"></i></motion.a>
                                <motion.a href="#" whileHover={{ scale: 1.1, backgroundColor: "#1A1A1A", color: "#EBE3D5" }} className="social-pill cursor-pointer"><i className="fab fa-linkedin-in"></i></motion.a>
                                <motion.a href="#" whileHover={{ scale: 1.1, backgroundColor: "#1A1A1A", color: "#EBE3D5" }} className="social-pill cursor-pointer"><i className="fab fa-twitter"></i></motion.a>
                            </div>

                            <div className="flex items-center gap-10">
                                <motion.button whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(26,26,26,0.2)" }} className="px-10 py-5 bg-[#1A1A1A] text-white font-bold text-[11px] uppercase tracking-[0.3em] rounded-sm cursor-pointer shadow-lg">
                                    Explore Projects
                                </motion.button>
                                <motion.a href="#contact" whileHover={{ x: 5 }} className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 cursor-pointer">
                                    Contact Us
                                </motion.a>
                            </div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center lg:justify-end">
                            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="visual-wrapper">
                                <div className="glass-plate"></div>
                                <img src="/52af7dbd-c81a-42c1-95bb-91aac68d0e31.png" alt="Ihtesham" className="profile-main cursor-pointer" />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ================= WHY HIRE ME (ORIGINAL WITH ALL HOVER EFFECTS) ================= */}
                <section className="py-32 px-6 lg:px-24 bg-[#F5F1EA] border-t border-[#D9D1C5]">
                    <div className="max-w-[1300px] mx-auto grid lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-5">
                            <div className="lg:sticky top-32">
                                <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] leading-tight tracking-tight mb-6">
                                    Why Hire Me?
                                </h2>
                                <p className="text-[#7D7D7D] text-lg leading-relaxed mb-10">
                                    I don't just build interfaces — I craft high-performance digital
                                    experiences that feel modern, fast, and intuitive.
                                </p>
                                <div className="bg-white p-8 rounded-[2rem] border border-[#D9D1C5] shadow-xl relative overflow-hidden">
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#EBE3D5] rounded-full blur-3xl opacity-40"></div>
                                    <p className="text-[#1A1A1A] italic text-base leading-relaxed mb-6 relative z-10">
                                        “Muhammad Ihtesham delivers scalable frontend systems with
                                        exceptional UI precision. A rare combination of design sense
                                        and engineering.”
                                    </p>
                                    <div className="relative z-10 flex items-end justify-between gap-6 flex-wrap">
                                        <div>
                                            <h4 className="font-bold text-[#1A1A1A]">Naeem Malik</h4>
                                            <span className="text-xs text-[#7D7D7D] uppercase tracking-widest">CEO, Intellix Soft</span>
                                        </div>
                                        <div className="w-32 sm:w-40 opacity-80">
                                            <img src="https://ahad-protfolio.vercel.app/assets/sign-Cz124HO1.png" alt="CEO Signature" className="w-full object-contain brightness-0 contrast-150" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 flex flex-col gap-6">
                            {skills.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="group relative bg-white border border-[#D9D1C5] rounded-[2rem] p-8 cursor-pointer transition-all duration-500 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-[#1A1A1A] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    <div className="relative z-10 flex items-start gap-6">
                                        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#F5F1EA] text-2xl group-hover:bg-white group-hover:text-[#1A1A1A] transition">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-[#1A1A1A] group-hover:text-white transition mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-[#7D7D7D] group-hover:text-white/80 leading-relaxed transition">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= WHAT I BUILD (ORIGINAL HOVER EFFECTS) ================= */}
                <section className="py-32 px-6 lg:px-32 bg-[#F5F1EA]">
                    <div className="max-w-[1300px] mx-auto text-center">
                        <h2 className="text-5xl font-black text-[#1A1A1A] mb-4">What I Build</h2>
                        <p className="text-[#7D7D7D] mb-20">Modern Frontend solutions with React, Next.js & Tailwind</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {services.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.03 }}
                                    className="group relative bg-white p-12 rounded-[2rem] border border-[#D9D1C5] cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-[0_25px_70px_rgba(26,26,26,0.15)]"
                                >
                                    <div className="absolute inset-0 bg-[#1A1A1A] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-xl bg-[#F5F1EA] text-3xl text-[#1A1A1A] mb-8 group-hover:bg-white group-hover:text-[#1A1A1A] transition">
                                            {item.icon}
                                        </div>
                                        <h3 className="text-2xl font-black mb-4 text-[#1A1A1A] group-hover:text-white transition">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-[#7D7D7D] group-hover:text-white/80 transition leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FEATURED PROJECTS (ORIGINAL) */}
                <section className="py-32 px-6 lg:px-32">
                    <div className="max-w-[1440px] mx-auto">
                        <h2 className="text-5xl font-black text-center mb-20">Featured Projects</h2>
                        <div className="space-y-12">
                            {[1, 2].map((project, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="bg-[#F5F1EA] rounded-[3rem] p-8 lg:p-12 border border-[#D9D1C5] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center cursor-pointer group">
                                    <div className="rounded-[2rem] overflow-hidden border border-[#D9D1C5]"><img src={`https://via.placeholder.com/800x500/EBE3D5/1A1A1A?text=Project+${project}`} className="w-full group-hover:scale-105 transition-transform duration-700" alt="Project" /></div>
                                    <div>
                                        <h3 className="text-3xl font-black mb-6">Bixitech - Robotics & AI Automation</h3>
                                        <p className="text-[#7D7D7D] mb-8 text-lg">A modern platform for a technology company providing robotics and AI industrial solutions.</p>
                                        <button className="px-8 py-3 bg-[#1A1A1A] text-white rounded-full font-bold text-xs uppercase tracking-widest cursor-pointer hover:scale-105 transition-all">Live Demo</button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS & BLOG (ORIGINAL) */}
                <section className="py-32 px-6 lg:px-32 bg-[#F5F1EA]">
                    <div className="max-w-[1440px] mx-auto text-center">
                        <h2 className="text-5xl font-black mb-20">Client Success Stories</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
                            {[1, 2, 3].map((t) => (
                                <motion.div key={t} className="bg-white p-10 rounded-3xl border border-[#D9D1C5] text-left cursor-pointer hover:shadow-xl transition-all">
                                    <div className="text-yellow-500 mb-4">★★★★★</div>
                                    <p className="text-[#1A1A1A] font-bold mb-6 italic">"Great communicator and clearly a heavy hitter in the tech space!"</p>
                                    <div className="flex items-center gap-4"><div className="w-10 h-10 bg-[#1A1A1A] rounded-full"></div><div><p className="font-black text-sm">Client Name</p><p className="text-[10px] text-[#7D7D7D]">USA, Upwork</p></div></div>
                                </motion.div>
                            ))}
                        </div>
                        <h2 className="text-5xl font-black mb-20">My Blog</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[1, 2, 3].map((b) => (
                                <motion.div key={b} whileHover={{ y: -5 }} className="bg-[#EBE3D5] rounded-3xl overflow-hidden border border-[#D9D1C5] text-left cursor-pointer">
                                    <div className="h-48 bg-[#D9D1C5]"><img src={`https://via.placeholder.com/400x200/F5F1EA/1A1A1A?text=Article+${b}`} className="w-full h-full object-cover" alt="Blog" /></div>
                                    <div className="p-8">
                                        <p className="text-[10px] font-bold text-[#7D7D7D] mb-2 uppercase">April 2026 • Development</p>
                                        <h3 className="text-xl font-black mb-4">Building Modern React Apps in 2026</h3>
                                        <button className="text-[10px] font-bold border-b border-[#1A1A1A] pb-1 cursor-pointer">Read More</button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FINAL CTA (ORIGINAL) */}
                <section className="py-20 text-center bg-[#EBE3D5]">
                    <h2 className="text-3xl font-black mb-8">Interested in working together?</h2>
                    <button className="px-12 py-4 bg-[#1A1A1A] text-white rounded-full font-bold uppercase tracking-widest cursor-pointer hover:scale-110 transition-all shadow-xl">Get in Touch</button>
                </section>

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .social-pill {
                        background: #FFFFFF; border: 1px solid #D9D1C5; width: 45px; height: 45px;
                        border-radius: 50%; display: flex; align-items: center; justify-content: center;
                        transition: 0.3s; color: #1A1A1A; font-size: 16px;
                    }
                    .reflected-text {
                        font-size: 14px; font-weight: 800; letter-spacing: 0.5em; text-transform: uppercase; color: transparent;
                        -webkit-text-stroke: 0.5px #1A1A1A; position: relative; display: inline-block; line-height: 1;
                        -webkit-box-reflect: below 2px linear-gradient(transparent, rgba(0,0,0,0.2));
                    }
                    .visual-wrapper { position: relative; display: flex; justify-content: center; align-items: center; }
                    .glass-plate { position: absolute; width: 440px; height: 440px; background: rgba(255, 255, 255, 0.4); border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.9); z-index: 1; }
                    .profile-main { width: 380px; height: 380px; border-radius: 50%; object-fit: cover; object-position: 50% 20%; z-index: 10; border: 15px solid #EBE3D5; box-shadow: 0 30px 60px rgba(0,0,0,0.08); }
                    .cursor-pointer { cursor: pointer !important; }
                    @media (max-width: 768px) {
                        .glass-plate { width: 280px; height: 280px; }
                        .profile-main { width: 250px; height: 250px; border-width: 10px; }
                        .reflected-text { font-size: 8px; letter-spacing: 0.2em; }
                    }
                    `}} />
            </div>
        </div>
    );
};

export default Home;