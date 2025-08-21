import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TelecomCard from './components/TelecomCard';
import TelecomModal from './components/TelecomModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalContent = "Johan: Hoy no solo celebramos tu cumpleaños, sino también la increible persona que eres. El Arbol de Jade que te dí lo elegí porque simboliza todo lo que representas para mí. Su fortaleza y resistencia reflejan tu capacidad para guiar a muchas personas incluso en los momentos más desafiantes. Sus hojas Verdes y abundantes representan el crecimiento que he tenido gracias a tu mentoría, paciencia y amistad. por lo que vi esa planta en algúnas culturas atrae prosperidad, y yo ya me siento inmensamente prospero por haber encontrado un mentor y amigo como tú, Cada vez que riegues esta plantita, espero que recuerdes que, así como ella echará raices fuertes, tu impacto en mi vida ya dejó una huella permanente. hasta aquí terminó el uso de IA jaskajs, sabes que yo no soy mucho de expresarme, asi que tiré un promt a la IA contandole todo lo que hiciste por mí hasta ahora y que lo relacionara con alguna planta para poder dartela con algún simbolizmo, ya que dijiste que te gustaban las plantas. asi que bueno eso ajsksa. nomas decirte que me encuentro muy agradecido contigo por siempre impulsarme a mi y a los demás a hacer cosas en el citt jaskas, en todo este rato que llevo siendo tu amigo te eh visto más como un hermano mayor y mentor, no tengo palabras para agradecerte todas las oportunidades y ayudas que nos brindas constantemente, haré todo lo posible para que cuando vuelvas el citt no esté para la kgada ajskas, espero algún día poder devolverte todo el apoyo que me das. Muchas gracias por todo, Felíz cumpleaños Rey";

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-green-900 to-emerald-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <TelecomCard onOpenModal={handleOpenModal} />
      </motion.div>

      <TelecomModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        content={modalContent}
      />
    </div>
  );
}