import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const ProcessStep: React.FC<{
  step: number;
  title: string;
  description: string;
  delay: number;
}> = ({ step, title, description, delay }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative flex items-start space-x-4 sm:space-x-6"
    >
      <div className="flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: delay + 0.2, type: 'spring' }}
          className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-full flex items-center justify-center shadow-lg"
        >
          <span className="text-white text-2xl sm:text-3xl font-bold">{step}</span>
        </motion.div>
        {step < 3 && (
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 0.8, delay: delay + 0.5 }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#00AEEF] to-transparent"
            style={{ top: '80px', height: '60px' }}
          />
        )}
      </div>
      <div className="flex-1 pt-2">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.3 }}
          className="text-xl sm:text-2xl font-bold text-[#002D62] mb-3"
        >
          {title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
          className="text-[#666666] leading-relaxed"
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
};

const Process: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: 'Analyse Initiale',
      description:
        'Analyse approfondie de votre site existant pour identifier toutes les dépendances, personnalisations et configurations spécifiques à migrer.',
    },
    {
      step: 2,
      title: 'Plan de Migration',
      description:
        'Élaboration d\'un plan de migration détaillé incluant la mise à jour des 111 modules et la stratégie de migration des 3500 articles.',
    },
    {
      step: 3,
      title: 'Exécution et Tests',
      description:
        'Exécution de la migration dans un environnement de staging, suivi de tests fonctionnels et utilisateur complets avant la mise en production.',
    },
  ];

  return (
    <section id="processus" className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Notre Processus de Migration
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Un processus structuré et méthodique pour garantir une migration réussie
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8 sm:space-y-12">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.step}
              step={step.step}
              title={step.title}
              description={step.description}
              delay={index * 0.2}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0, 45, 98, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white rounded-lg font-semibold text-lg hover:from-[#003d7a] hover:to-[#0099cc] transition-all shadow-xl"
          >
            Démarrer votre migration
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
