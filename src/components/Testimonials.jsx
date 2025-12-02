import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Testimonials = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const testimonials = [
        {
            name: 'Carlos Rodríguez',
            role: 'Cliente Residencial',
            rating: 5,
            text: 'Excelente trabajo en las rejas de mi casa. Mario es un profesional de primera, muy prolijo y cumplidor. Super recomendable.',
            avatar: 'CR'
        },
        {
            name: 'María González',
            role: 'Propietaria de Negocio',
            rating: 5,
            text: 'Contraté a Mario para hacer un portón corredizo en mi local. El resultado superó mis expectativas. ¡Trabajo impecable!',
            avatar: 'MG'
        },
        {
            name: 'Juan Pérez',
            role: 'Cliente Residencial',
            rating: 5,
            text: 'Muy buen servicio, llegó puntual, trabajó limpio y el precio fue justo. Las barandas quedaron hermosas. Muy conforme.',
            avatar: 'JP'
        },
        {
            name: 'Laura Martínez',
            role: 'Arquitecta',
            rating: 5,
            text: 'He trabajado con Mario en varios proyectos. Siempre cumple con los plazos y la calidad es excepcional. Un verdadero profesional.',
            avatar: 'LM'
        },
        {
            name: 'Roberto Sánchez',
            role: 'Cliente Comercial',
            rating: 5,
            text: 'Hizo toda la estructura metálica de mi galpón. Trabajo sólido, seguro y terminado en tiempo récord. ¡Recomendadísimo!',
            avatar: 'RS'
        },
        {
            name: 'Ana Torres',
            role: 'Cliente Residencial',
            rating: 5,
            text: 'Mario arregló unas protecciones que tenía oxidadas y quedaron como nuevas. Además me asesoró para futuros proyectos. Excelente atención.',
            avatar: 'AT'
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section id="testimonials" className="section-padding bg-dark-900">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                        Lo Que Dicen{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                            Nuestros Clientes
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="group bg-dark-800 border border-dark-700 rounded-2xl p-8 card-hover"
                        >
                            {/* Stars */}
                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 text-primary-500"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-gray-300 leading-relaxed mb-6 italic">
                                "{testimonial.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-bold text-sm">
                                        {testimonial.avatar}
                                    </span>
                                </div>
                                <div>
                                    <div className="font-bold text-white">
                                        {testimonial.name}
                                    </div>
                                    <div className="text-gray-400 text-sm">
                                        {testimonial.role}
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Quote Icon */}
                            <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                                <svg className="w-12 h-12 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Trust Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-12 p-8 bg-dark-800/50 border border-dark-700 rounded-2xl"
                >
                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-12">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-500 mb-1">⭐ 5.0</div>
                            <div className="text-gray-400 text-sm">Calificación Promedio</div>
                        </div>
                        <div className="hidden md:block w-px h-12 bg-dark-700"></div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-500 mb-1">200+</div>
                            <div className="text-gray-400 text-sm">Clientes Satisfechos</div>
                        </div>
                        <div className="hidden md:block w-px h-12 bg-dark-700"></div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-500 mb-1">100%</div>
                            <div className="text-gray-400 text-sm">Recomendación</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
