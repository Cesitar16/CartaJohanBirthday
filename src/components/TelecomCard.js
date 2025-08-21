import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, ChevronDown, MessageSquare, Globe, Satellite, Phone } from 'lucide-react';

const TelecomCard = ({ onOpenModal }) => {
  const [cardText] = useState("¡Haz clic para ver el mensaje mi King!");

  const icons = [
    { icon: Globe, color: "text-green-300" },
    { icon: Satellite, color: "text-lime-300" },
    { icon: Phone, color: "text-emerald-300" },
    { icon: Wifi, color: "text-yellow-300" },
  ];

  return (
    <motion.div
      layout
      onClick={onOpenModal}
      className="relative bg-gradient-to-br from-green-700 to-emerald-900 rounded-3xl shadow-2xl cursor-pointer overflow-hidden p-8 md:p-10 flex flex-col justify-between items-center text-center"
      style={{ minHeight: '220px', maxWidth: '350px', width: '100%' }}
      transition={{ layout: { duration: 0.6, type: "spring", damping: 15, stiffness: 200 } }}
    >
      <motion.div layout="position" className="flex flex-col items-center mb-4">
        <div className="flex items-center justify-center mb-4 space-x-3">
          {icons.map((IconComp, index) => (
            <motion.div
              key={index}
              className={`p-3 bg-white/20 rounded-full ${IconComp.color}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5, type: "spring" }}
            >
              <IconComp.icon className="w-6 h-6" />
            </motion.div>
          ))}
        </div>
        <h2 className="text-3xl font-bold text-white">
          <motion.span layout="position">TeleCard</motion.span>
        </h2>
        <p className="text-white/80 text-lg mt-2">
          {cardText}
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <ChevronDown className="w-8 h-8 text-white" />
      </motion.div>
    </motion.div>
  );
};

export default TelecomCard;