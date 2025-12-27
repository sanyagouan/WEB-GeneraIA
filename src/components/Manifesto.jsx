import { motion } from 'framer-motion';
import { AlertTriangle, Target, Rocket, DollarSign } from 'lucide-react';

const principles = [
  {
    icon: AlertTriangle,
    title: 'Honestidad Brutal',
    text: 'Si tu problema no se resuelve con automatización, te lo diremos. No vendemos aire.'
  },
  {
    icon: Target,
    title: 'Obsesión por el ROI',
    text: 'Cada línea de código debe justificar su coste. Medimos todo. Si no genera valor, no lo hacemos.'
  },
  {
    icon: Rocket,
    title: 'Velocidad de Ejecución',
    text: 'MVP funcional en 2 semanas. Iteraciones semanales. Nada de proyectos eternos que nunca terminan.'
  },
  {
    icon: DollarSign,
    title: 'Transparencia Total',
    text: 'Código abierto cuando es posible. Dashboard de métricas en tiempo real. Sabes exactamente qué pagas.'
  }
];

const Manifesto = () => {
  return (
    <section id="manifesto" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Manifesto */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 glassmorphism rounded-full">
              <span className="text-sm font-mono text-accent">Nuestro Manifiesto</span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              No queremos venderte <span className="text-gradient">horas</span>.
              <br />
              Queremos venderte <span className="text-gradient">resultados</span>.
            </h2>

            <div className="space-y-4">
              <p className="text-xl text-text-secondary leading-relaxed">
                Cada empresa pierde dinero por ineficiencias operativas. Es un hecho. 
              </p>
              <p className="text-xl text-text-secondary leading-relaxed">
                Procesos manuales. Errores humanos. Sistemas que no hablan entre sí. 
                Horas desperdiciadas en tareas repetitivas.
              </p>
              <p className="text-xl text-text-primary font-semibold leading-relaxed">
                Si no hay ROI medible, no hay trato. Simple.
              </p>
            </div>

            {/* CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glassmorphism rounded-xl p-6 border-l-4 border-accent"
            >
              <h3 className="font-bold text-xl mb-2">¿Tu empresa está sangrando dinero?</h3>
              <p className="text-text-secondary mb-4">
                Auditoría gratuita de 30 minutos. Identificamos las 3 mayores fugas de tu operación.
              </p>
              <button className="px-6 py-3 bg-accent hover:bg-accent-dark text-background font-bold rounded-lg transition-all">
                Solicitar Auditoría →
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Principles */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glassmorphism rounded-xl p-6 hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-text-primary">
                        {principle.title}
                      </h3>
                      <p className="text-text-secondary">
                        {principle.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glassmorphism rounded-2xl p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h4 className="text-4xl font-bold text-accent mb-2">70%</h4>
              <p className="text-text-secondary">Reducción de costes operativos</p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-primary mb-2">24/7</h4>
              <p className="text-text-secondary">Disponibilidad del sistema</p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-accent mb-2">&lt;2 sem</h4>
              <p className="text-text-secondary">Tiempo de implementación</p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-primary mb-2">340%</h4>
              <p className="text-text-secondary">ROI promedio</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Manifesto;
