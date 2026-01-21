import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink } from 'lucide-react';
// import { MessageCircle } from 'lucide-react'; // If lucide-react has it, otherwise use custom SVG or generic icon

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Interested in working together? Connect with me.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="p-3 bg-white rounded-lg text-blue-600 shadow-sm">
                <Mail size={24} />
              </div>
              <div className="overflow-hidden">
                <h4 className="font-semibold text-slate-900">Email</h4>
                <a href="mailto:karanilarry@gmail.com" className="text-slate-600 hover:text-blue-600 transition-colors truncate block">
                  karanilarry@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="p-3 bg-white rounded-lg text-blue-600 shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Location</h4>
                <p className="text-slate-600">Nairobi, Kenya</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="p-3 bg-white rounded-lg text-blue-600 shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Phone</h4>
                <a href="tel:+254701043047" className="text-slate-600 hover:text-blue-600 transition-colors">
                  +254 701 043 047
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5 }}
             className="flex flex-col justify-center gap-4"
          >
             <a 
               href="https://wa.me/254701043047"
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#20bd5a] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
             >
               <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                 <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
               </svg>
               Chat on WhatsApp
             </a>
             <div className="flex justify-center gap-6 mt-4">
                <a href="https://github.com/LarryKarani" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 rounded-full text-slate-600 hover:text-slate-900 transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/larry-karani/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 rounded-full text-blue-600 hover:text-blue-700 transition-colors">
                  <Linkedin size={24} />
                </a>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
