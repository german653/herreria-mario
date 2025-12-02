import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section id="about" className="section-padding bg-dark-900">
            <div className="container-custom">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Left Content */}
                    <motion.div variants={itemVariants}>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
                            Sobre{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                                Nosotros
                            </span>
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Soy <strong className="text-primary-500">Mario Roberto Oviedo</strong>, herrero profesional con más de 15 años de experiencia transformando el metal en obras de arte funcionales y duraderas.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Mi pasión por el trabajo artesanal y el compromiso con la excelencia me han permitido crear soluciones personalizadas para cientos de clientes en toda la zona de Buenos Aires.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            Cada proyecto es único y lo abordo con dedicación, precisión y atención al detalle, garantizando resultados que superan las expectativas.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { number: '15+', label: 'Años' },
                                { number: '200+', label: 'Proyectos' },
                                { number: '100%', label: 'Satisfacción' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className="text-center"
                                >
                                    <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-400 text-sm font-medium">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Content - Image/Skills */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        {/* Main Image Placeholder */}
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500/20 to-primary-700/20 aspect-[4/3] border border-dark-700">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <svg className="w-24 h-24 text-primary-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                    <p className="text-gray-400 text-sm">Trabajo profesional de herrería</p>
                                </div>
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="space-y-4">
                            {[
                                { skill: 'Soldadura y Fabricación', level: 100 },
                                { skill: 'Diseño Personalizado', level: 95 },
                                { skill: 'Instalación Profesional', level: 100 },
                            ].map((item, index) => (
                                <div key={index}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-gray-300 font-medium">{item.skill}</span>
                                        <span className="text-primary-500 font-semibold">{item.level}%</span>
                                    </div>
                                    <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={isInView ? { width: `${item.level}%` } : { width: 0 }}
                                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                                            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
