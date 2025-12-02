import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const FeatureCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  delay: number;
}> = ({ icon, title, description, delay }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.1, type: 'spring' }}
        className="w-16 h-16 bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-xl flex items-center justify-center mb-6"
      >
        <span className="text-white text-3xl">{icon}</span>
      </motion.div>
      <h3 className="text-xl sm:text-2xl font-bold text-[#002D62] mb-4">{title}</h3>
      <p className="text-[#666666] leading-relaxed">{description}</p>
    </motion.div>
  );
};

const Features: React.FC = () => {
  const features = [
    {
      icon: '📦',
      title: 'Migration Complète',
      description:
        'Migration de tous vos produits, catégories, clients et commandes avec préservation totale de l\'historique et des données.',
    },
    {
      icon: '🔧',
      title: 'Mise à Jour des Modules',
      description:
        'Intégration et mise à jour des 111 modules pour assurer une compatibilité parfaite avec PrestaShop 8/9.',
    },
    {
      icon: '✅',
      title: 'Tests Approfondis',
      description:
        'Tests fonctionnels complets et validation de toutes les fonctionnalités avant la mise en production.',
    },
    {
      icon: '🔄',
      title: 'Environnement de Staging',
      description:
        'Mise en place d\'un environnement de test pour valider la migration avant le passage en production.',
    },
    {
      icon: '⚡',
      title: 'Performance Optimisée',
      description:
        'Optimisation des performances pour garantir une expérience utilisateur fluide et rapide.',
    },
    {
      icon: '🛡️',
      title: 'Sécurité Renforcée',
      description:
        'Migration sécurisée avec sauvegarde complète et plan de rollback en cas de problème.',
    },
  ];

  return (
    <section id="fonctionnalites" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Fonctionnalités Principales
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Une migration complète et professionnelle de votre boutique PrestaShop
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
