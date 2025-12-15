import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const Gallery = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryItems = [
        { id: 1, title: 'Portón Elevadizo (Video)', category: 'Portones', type: 'video', src: '/video-porton.mp4' },
        { id: 2, title: 'Portón Elevadizo', category: 'Portones', type: 'image', src: '/porton-elevadizo.jpeg' },
        { id: 3, title: 'Portón Corredizo', category: 'Portones', type: 'image', src: '/poton-corredizo.jpeg' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="gallery" className="section-padding bg-dark-950">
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
                        Galería de{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                            Trabajos
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Algunos de mis proyectos realizados. Cada trabajo refleja mi compromiso con la excelencia.
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="group relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 cursor-pointer"
                            onClick={() => setSelectedImage(item)}
                        >
                            {/* Content: Video, Image, or Placeholder */}
                            {item.type === 'video' && item.src ? (
                                <>
                                    <video
                                        src={item.src}
                                        className="absolute inset-0 w-full h-full object-cover z-0"
                                        muted
                                        playsInline
                                    />
                                    {/* Play button overlay for video */}
                                    <div className="absolute inset-0 flex items-center justify-center z-10">
                                        <div className="w-20 h-20 bg-primary-500/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </>
                            ) : item.type === 'image' && item.src ? (
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover z-0"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-700/20 flex items-center justify-center z-0">
                                    <svg className="w-16 h-16 text-primary-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                            )}

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-30 group-hover:opacity-50 transition-opacity duration-300 z-15"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-20">
                                <div className="inline-block px-3 py-1 bg-primary-500/20 border border-primary-500/50 rounded-full text-primary-400 text-xs font-semibold mb-2">
                                    {item.category}
                                </div>
                                <h3 className="font-display text-xl font-bold text-white">
                                    {item.title}
                                </h3>
                            </div>

                            {/* Hover Icon */}
                            <div className="absolute top-4 right-4 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300 z-20">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <p className="text-gray-400 mb-6">
                        ¿Quieres ver más trabajos o necesitas un proyecto personalizado?
                    </p>
                    <a
                        href="https://wa.me/5493541624118?text=Hola!%20Vengo%20de%20tu%20p%C3%A1gina%20web.%20Me%20encantaron%20los%20trabajos%20en%20la%20galer%C3%ADa%20y%20quisiera%20hacer%20una%20consulta."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center space-x-2"
                    >
                        <span>Contactar por WhatsApp</span>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                    </a>
                </motion.div>
            </div>

            {/* Modal Simple (opcional) */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
                >
                    <div className="max-w-4xl w-full bg-dark-900 rounded-2xl p-8 text-center">
                        <h3 className="font-display text-3xl font-bold text-white mb-4">
                            {selectedImage.title}
                        </h3>
                        <p className="text-primary-500 mb-6">{selectedImage.category}</p>
                        {/* Show video, image, or placeholder */}
                        {selectedImage.type === 'video' && selectedImage.src ? (
                            <div className="aspect-video bg-black rounded-xl overflow-hidden">
                                <video
                                    src={selectedImage.src}
                                    className="w-full h-full object-contain"
                                    controls
                                    autoPlay
                                    loop
                                />
                            </div>
                        ) : selectedImage.type === 'image' && selectedImage.src ? (
                            <div className="aspect-video bg-black rounded-xl overflow-hidden flex items-center justify-center">
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        ) : (
                            <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center">
                                <svg className="w-24 h-24 text-primary-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        )}
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="mt-6 btn-secondary"
                        >
                            Cerrar
                        </button>
                    </div>
                </motion.div>
            )}
        </section>
    );
};

export default Gallery;
