import { motion } from 'framer-motion';
import { Bot, Workflow, Cloud, Code, Database, Zap, TrendingUp, Shield } from 'lucide-react';

const services = [
  {
    icon: Workflow,
    title: 'Automatización de Procesos',
    description: 'Workflows n8n que eliminan 80% del trabajo manual. Integración con cualquier plataforma.',
    metrics: '-70% costes operativos',
    size: 'large',
    gradient: 'from-blue-500/20 to-purple-500/20'
  },
  {
    icon: Bot,
    title: 'Agentes IA Autónomos',
    description: 'Asistentes que responden, reservan, gestionan y venden 24/7. Sin vacaciones.',
    metrics: '+200% disponibilidad',
    size: 'large',
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
  {
    icon: Cloud,
    title: 'Infraestructura Cloud',
    description: 'Coolify + Contabo. Deploy automático. Escalable. Sin vendor lock-in.',
    metrics: '-60% costes cloud',
    size: 'medium',
    gradient: 'from-cyan-500/20 to-blue-500/20'
  },
  {
    icon: Code,
    title: 'APIs Custom',
    description: 'Endpoints a medida para conectar tus sistemas legacy con el futuro.',
    metrics: '100% compatible',
    size: 'small',
    gradient: 'from-green-500/20 to-emerald-500/20'
  },
  {
    icon: Database,
    title: 'Arquitectura de Datos',
    description: 'Pipelines ETL. Data warehouses. Analytics en tiempo real.',
    metrics: 'Decisiones data-driven',
    size: 'medium',
    gradient: 'from-orange-500/20 to-red-500/20'
  },
  {
    icon: TrendingUp,
    title: 'Optimización ROI',
    description: 'Métricas claras. Dashboard en vivo. Sabemos cuánto ganas por cada € invertido.',
    metrics: 'ROI medible',
    size: 'small',
    gradient: 'from-emerald-500/20 to-green-500/20'
  }
];

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;
  
  const sizeClasses = {
    large: 'col-span-2 row-span-2',
    medium: 'col-span-2',
    small: 'col-span-1'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`${sizeClasses[service.size]} glassmorphism rounded-2xl p-6 lg:p-8 group hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Icon */}
        <div className="mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>

        {/* Content */}
        <h3 className="text-xl lg:text-2xl font-bold mb-3 text-text-primary">
          {service.title}
        </h3>
        
        <p className="text-text-secondary mb-4 flex-grow">
          {service.description}
        </p>

        {/* Metric */}
        <div className="flex items-center gap-2 text-accent font-mono text-sm">
          <Zap className="w-4 h-4" />
          <span>{service.metrics}</span>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="servicios" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-4">
            No vendemos <span className="text-gradient">horas</span>.
            <br />
            Vendemos <span className="text-gradient">resultados</span>.
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Stack tecnológico probado en producción. Métricas reales. Sin promesas vacías.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6 auto-rows-[200px]">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="glassmorphism rounded-xl p-6 text-center">
            <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
            <h4 className="font-bold text-2xl mb-1">100%</h4>
            <p className="text-text-secondary text-sm">Cumplimiento de SLA</p>
          </div>
          
          <div className="glassmorphism rounded-xl p-6 text-center">
            <Code className="w-8 h-8 text-accent mx-auto mb-2" />
            <h4 className="font-bold text-2xl mb-1">&lt; 48h</h4>
            <p className="text-text-secondary text-sm">Tiempo de respuesta</p>
          </div>
          
          <div className="glassmorphism rounded-xl p-6 text-center">
            <TrendingUp className="w-8 h-8 text-primary-light mx-auto mb-2" />
            <h4 className="font-bold text-2xl mb-1">+340%</h4>
            <p className="text-text-secondary text-sm">ROI promedio</p>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Services;
