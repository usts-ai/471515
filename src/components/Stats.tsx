import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const StatCard: React.FC<{ value: string; label: string; delay: number }> = ({ value, label, delay }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-shadow"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: delay + 0.2, type: 'spring' }}
        className="w-16 h-16 bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-xl flex items-center justify-center mb-4 mx-auto"
      >
        <span className="text-white text-2xl font-bold">{value[0]}</span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: delay + 0.3 }}
        className="text-3xl sm:text-4xl font-bold text-[#002D62] text-center mb-2"
      >
        {value}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: delay + 0.4 }}
        className="text-[#666666] text-center text-sm sm:text-base"
      >
        {label}
      </motion.p>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    { value: '3500', label: 'Articles à migrer' },
    { value: '111', label: 'Modules à adapter' },
    { value: '100%', label: 'Données préservées' },
    { value: '24/7', label: 'Support disponible' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50 -mt-16 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Migration à Grande Échelle
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Une migration complète et sécurisée de votre boutique PrestaShop
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
