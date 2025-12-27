import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2">
              <span className="text-gradient">GeneraIA</span>
            </h3>
            <p className="text-text-secondary text-sm font-mono">
              Automatización sin excusas.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4 text-text-primary">Servicios</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li className="hover:text-primary transition-colors cursor-pointer">Automatización n8n</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Agentes IA</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Infraestructura Cloud</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Consultoría Estratégica</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-text-primary">Contacto</h4>
            <div className="space-y-3">
              <a href="mailto:hola@generaia.site" className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm">
                <Mail className="w-4 h-4" />
                hola@generaia.site
              </a>
              <div className="flex gap-4 pt-2">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="w-8 h-8 glassmorphism rounded-lg flex items-center justify-center hover:border-primary transition-all"
                >
                  <Linkedin className="w-4 h-4 text-primary" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="w-8 h-8 glassmorphism rounded-lg flex items-center justify-center hover:border-primary transition-all"
                >
                  <Github className="w-4 h-4 text-primary" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p className="font-mono">
            © {new Date().getFullYear()} GeneraIA. Hecho con código, no con promesas.
          </p>
          <p className="font-mono">
            Construido con Vite + React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
