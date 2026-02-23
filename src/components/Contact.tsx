import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Star } from 'lucide-react';

const Contact = () => {
    const contactInfo = [
        {
            icon: <Phone className="w-5 h-5" />,
            label: "Phone",
            value: "+1 (555) 123-4567",
            delay: 0.1
        },
        {
            icon: <Mail className="w-5 h-5" />,
            label: "Email",
            value: "hello@celestialguidance.com",
            delay: 0.2
        },
        {
            icon: <MapPin className="w-5 h-5" />,
            label: "Sanctuary",
            value: "123 Cosmic Way, Star City",
            delay: 0.3
        }
    ];

    const formFields = [
        { id: "name", label: "Your Name", type: "text", placeholder: "e.g. Orion Smith" },
        { id: "email", label: "Email Address", type: "email", placeholder: "e.g. orion@celestial.com" },
        { id: "message", label: "Your Message", type: "textarea", placeholder: "How can the stars guide you today?" }
    ];

    return (
        <section className="py-32 bg-secondary/30 relative overflow-hidden" id="contact">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    
                    {/* Left Column: Contact Info */}
                    <motion.div 
                        className="lg:w-2/5"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium block mb-4">Get in Touch</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-text mb-8">
                            Let the Stars <br />
                            <span className="italic">Lead the Way</span>
                        </h2>
                        <p className="text-text/70 leading-relaxed mb-12 max-w-md">
                            Whether you're seeking clarity on your path or looking to deepen your cosmic understanding, my sanctuary is open to your inquiries.
                        </p>

                        <div className="space-y-8">
                            {contactInfo.map((info, index) => (
                                <motion.div 
                                    key={index}
                                    className="flex items-start gap-4 group"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: info.delay, duration: 0.5 }}
                                >
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold shadow-sm group-hover:bg-gold group-hover:text-white transition-all duration-300">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-gold font-medium mb-1">{info.label}</p>
                                        <p className="text-text font-serif text-lg">{info.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Social Accent */}
                        <div className="mt-16 flex items-center gap-4 text-gold/30">
                            <Star size={16} fill="currentColor" />
                            <div className="h-[1px] w-24 bg-gold/20" />
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div 
                        className="lg:w-3/5"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-xl shadow-gold/5 border border-gold/10">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                {formFields.map((field, index) => (
                                    <motion.div 
                                        key={field.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                                    >
                                        <label htmlFor={field.id} className="block text-sm font-medium text-text/60 mb-2 ml-1">
                                            {field.label}
                                        </label>
                                        {field.type === "textarea" ? (
                                            <textarea
                                                id={field.id}
                                                rows={4}
                                                placeholder={field.placeholder}
                                                className="w-full px-5 py-4 rounded-xl border border-gold/10 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all duration-300 placeholder:text-text/30 resize-none"
                                            />
                                        ) : (
                                            <input
                                                type={field.type}
                                                id={field.id}
                                                placeholder={field.placeholder}
                                                className="w-full px-5 py-4 rounded-xl border border-gold/10 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all duration-300 placeholder:text-text/30"
                                            />
                                        )}
                                    </motion.div>
                                ))}

                                <motion.button
                                    type="submit"
                                    className="w-full bg-text text-white py-5 rounded-xl font-medium tracking-widest uppercase text-sm relative overflow-hidden group shadow-lg shadow-text/20"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        Send Message
                                        <Send size={16} />
                                    </span>
                                    
                                    {/* Shimmer Effect */}
                                    <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out" />
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
