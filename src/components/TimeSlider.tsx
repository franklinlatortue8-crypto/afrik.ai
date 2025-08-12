import React from 'react';
import { motion } from 'framer-motion';

interface TimeSliderProps {
  value: number;
  onChange: (value: number) => void;
  isVisible: boolean;
}

export const TimeSlider: React.FC<TimeSliderProps> = ({
  value,
  onChange,
  isVisible
}) => {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="absolute bottom-40 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-md px-6"
    >
      <div className="bg-black/30 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-2xl text-center">
        <h3 className="text-xl font-bold text-white mb-4">
          Objectif temporel
        </h3>
        
        <div className="space-y-4">
          <div className="relative">
            <input
              type="range"
              min="1"
              max="5"
              value={value}
              onChange={(e) => onChange(parseInt(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${(value - 1) * 25}%, rgba(255,255,255,0.2) ${(value - 1) * 25}%, rgba(255,255,255,0.2) 100%)`
              }}
            />
            <div className="flex justify-between text-sm text-white/60 mt-2">
              <span>1 an</span>
              <span>2 ans</span>
              <span>3 ans</span>
              <span>4 ans</span>
              <span>5 ans</span>
            </div>
          </div>
          
          <div className="text-2xl font-bold text-white">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              {value} an{value > 1 ? 's' : ''}
            </span>
          </div>
          
          <p className="text-white/60 text-sm">
            Période d'analyse pour le rapport de risques
          </p>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          cursor: pointer;
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          cursor: pointer;
          border: none;
        }
      `}</style>
    </motion.div>
  );
};

export default TimeSlider;