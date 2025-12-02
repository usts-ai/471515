import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'GitHub', icon: '💻', href: '#' },
  ];

  const footerLinks = {
    'Services': [
      { label: 'Migration PrestaShop', href: '#' },
      { label: 'Mise à jour des modules', href: '#' },
      { label: 'Optimisation performance', href: '#' },
      { label: 'Support technique', href: '#' },
    ],
    'Ressources': [
      { label: 'Documentation', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Guides', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
    'Entreprise': [
      { label: 'À propos', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Mentions légales', href: '#' },
      { label: 'Confidentialité', href: '#' },
    ],
  };

  return (
    <footer id="contact" className="bg-gradient-to-br from-[#002D62] to-[#003d7a] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00AEEF] to-white rounded-lg flex items-center justify-center">
                <span className="text-[#002D62] font-bold text-xl">P</span>
              </div>
              <span className="font-bold text-xl">PrestaMigrate</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Migration professionnelle de votre boutique PrestaShop avec expertise et précision.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-[#00AEEF] transition-colors text-xl"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-bold text-lg mb-4 text-[#00AEEF]">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + linkIndex * 0.05 }}
                      whileHover={{ x: 5, color: '#00AEEF' }}
                      className="text-white/80 hover:text-[#00AEEF] transition-colors block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/20 pt-8 mt-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} PrestaMigrate. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="text-white/60 hover:text-white transition-colors"
              >
                Mentions légales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="text-white/60 hover:text-white transition-colors"
              >
                Politique de confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="text-white/60 hover:text-white transition-colors"
              >
                CGU
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
