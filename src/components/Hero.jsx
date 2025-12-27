import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const NodeGraph = () => {
  const nodes = [
    { id: 'caos', label: 'Caos', x: 10, y: 50, color: 'text-red-500' },
    { id: 'proceso1', label: 'Proceso Manual', x: 30, y: 30, color: 'text-orange-500' },
    { id: 'proceso2', label: 'Error Humano', x: 30, y: 70, color: 'text-orange-500' },
    { id: 'ia', label: 'Agente IA', x: 55, y: 50, color: 'text-primary' },
    { id: 'n8n', label: 'n8n Workflow', x: 75, y: 40, color: 'text-primary-light' },
    { id: 'roi', label: 'Rentabilidad', x: 90, y: 50, color: 'text-accent' }
  ];

  const connections = [
    { from: 'caos', to: 'proceso1' },
    { from: 'caos', to: 'proceso2' },
    { from: 'proceso1', to: 'ia' },
    { from: 'proceso2', to: 'ia' },
    { from: 'ia', to: 'n8n' },
    { from: 'n8n', to: 'roi' }
  ];

  return (
    <div className="relative w-full h-64 lg:h-80">
      <svg className="absolute inset-0 w-full h-full">
        {connections.map((conn, idx) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          return (
            <motion.line
              key={idx}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="url(#gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 1.5, delay: idx * 0.2 }}
            />
          );
        })}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>
      
      {nodes.map((node, idx) => (
        <motion.div
          key={node.id}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${node.color}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: idx * 0.15 }}
        >
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${node.id === 'roi' ? 'bg-accent' : node.id === 'caos' ? 'bg-red-500' : 'bg-primary'} glow`} />
            <span className="text-xs mt-2 font-mono whitespace-nowrap hidden lg:block">{node.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glassmorphism rounded-full"
            >
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-mono text-text-secondary">Automatización Empresarial</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Tu empresa tiene{' '}
              <span className="text-gradient">fugas de dinero</span>.
              <br />
              Nosotros las sellamos.
            </h1>

            <p className="text-xl text-text-secondary max-w-xl">
              Consultoría estratégica + Agentes IA + Workflows n8n.
              <br />
              <span className="text-text-primary font-semibold">Sin excusas. Sin bullshit.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary hover:bg-primary-hover rounded-lg font-semibold flex items-center justify-center gap-2 glow transition-all"
              >
                Auditoría Gratuita
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glassmorphism rounded-lg font-semibold hover:border-primary transition-all"
              >
                Ver Casos de Éxito
              </motion.button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-text-muted font-mono">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span>ROI promedio: +340%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span>Tiempo de implementación: 2-4 semanas</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Node Graph */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glassmorphism rounded-2xl p-8">
              <div className="mb-4">
                <h3 className="text-sm font-mono text-text-secondary mb-1">
                  workflow.generaia.site
                </h3>
                <div className="h-px bg-gradient-to-r from-primary via-accent to-transparent" />
              </div>
              <NodeGraph />
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Background decorative grid */}
      <div className="absolute inset-0 -z-20 opacity-20">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px]" />
      </div>
    </section>
  );
};

export default Hero;
