import React from 'react';
import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';

interface HeaderProps {
  isZoomedIn: boolean;
  onVoiceClick: () => void;
  selectedCountry?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  isZoomedIn, 
  onVoiceClick,
  selectedCountry 
}) => {
  return (
    <>
      {/* Main Title - Hidden when zoomed in */}
      {!isZoomedIn && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20 text-center"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl">
              Afrik.ai
            </span>
          </h1>
          <div className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur opacity-75"></div>
              <button
                onClick={onVoiceClick}
                className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4 transition-all duration-300 hover:bg-white/20"
                aria-label="Reconnaissance vocale"
              >
                <Mic className="w-8 h-8 text-white" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Compact Voice Button - Shown when zoomed in */}
      {isZoomedIn && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 z-20"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onVoiceClick}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 transition-all duration-300 hover:bg-white/20"
            aria-label="Reconnaissance vocale"
          >
            <Mic className="w-5 h-5 text-white" />
          </motion.button>
        </motion.div>
      )}

      {/* Country Title - Shown when zoomed in */}
      {isZoomedIn && selectedCountry && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
              {selectedCountry}
            </span>
          </h2>
        </motion.div>
      )}
    </>
  );
};

export default Header;