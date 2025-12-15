import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '#home' },
        { name: 'Sobre Nosotros', href: '#about' },
        { name: 'Servicios', href: '#services' },
        { name: 'Galería', href: '#gallery' },
        { name: 'Contacto', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
                    }`}
            >
                <div className="container-custom px-4 md:px-8 lg:px-16">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center space-x-3"
                        >
                            <img
                                src="/logo.png"
                                alt="Mario Roberto Oviedo"
                                className="h-10 w-auto object-contain"
                            />
                            <span className="font-display text-lg font-bold text-white">
                                Mario R. Oviedo
                            </span>
                        </motion.div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    className="text-gray-300 hover:text-primary-600 transition-colors duration-200 font-medium text-sm"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <motion.a
                                href="https://wa.me/5493541624118?text=Hola!%20Vengo%20de%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20servicios%20de%20herrer%C3%ADa."
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 }}
                                className="btn-primary text-sm"
                            >
                                Contactar
                            </motion.a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden text-white p-2 rounded-md hover:bg-dark-800 transition-colors"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Fullscreen Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-dark-900/98 backdrop-blur-lg z-50 md:hidden"
                    >
                        {/* Close Button - Top Right */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="absolute top-6 right-6 text-gray-400 hover:text-white p-3 rounded-full hover:bg-dark-800 transition-all"
                            aria-label="Close menu"
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </motion.button>

                        {/* Centered Navigation Links */}
                        <div className="flex flex-col items-center justify-center h-full px-6">
                            <nav className="space-y-8">
                                {navLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => scrollToSection(e, link.href)}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + 0.1 * index }}
                                        className="block text-center text-3xl md:text-4xl font-bold text-white hover:text-primary-500 transition-colors duration-300"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </nav>

                            {/* CTA Button */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="mt-12"
                            >
                                <a
                                    href="https://wa.me/5493541624118?text=Hola!%20Vengo%20de%20tu%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20servicios%20de%20herrer%C3%ADa."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary text-lg px-8 py-4"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Contactar Ahora
                                </a>
                            </motion.div>
                        </div>

                        {/* Decorative gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent pointer-events-none" />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
