import React from 'react';
import { motion } from 'framer-motion';
import { Risk } from '../types/api';

interface RiskSelectorProps {
  risks: Risk[];
  selectedRisks: number[];
  onRiskToggle: (riskId: number) => void;
  isVisible: boolean;
}

const categoryColors = {
  NATURAL: 'bg-orange-500/20 border-orange-400 text-orange-100',
  HEALTH: 'bg-green-500/20 border-green-400 text-green-100',
  SECURITY: 'bg-red-500/20 border-red-400 text-red-100',
  ECONOMIC: 'bg-blue-500/20 border-blue-400 text-blue-100',
  POLITICAL: 'bg-purple-500/20 border-purple-400 text-purple-100',
  ENVIRONMENTAL: 'bg-teal-500/20 border-teal-400 text-teal-100',
};

export const RiskSelector: React.FC<RiskSelectorProps> = ({
  risks,
  selectedRisks,
  onRiskToggle,
  isVisible
}) => {
  if (!isVisible) return null;

  const groupedRisks = risks.reduce((acc, risk) => {
    if (!acc[risk.category]) {
      acc[risk.category] = [];
    }
    acc[risk.category].push(risk);
    return acc;
  }, {} as Record<string, Risk[]>);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-32 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-4xl px-6"
    >
      <div className="bg-black/30 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-2xl">
        <h3 className="text-2xl font-bold text-white text-center mb-6">
          Sélectionnez les risques à analyser
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
          {Object.entries(groupedRisks).map(([category, categoryRisks]) => (
            <div key={category} className="space-y-2">
              <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wide">
                {categoryRisks[0].category_display}
              </h4>
              {categoryRisks.map((risk) => (
                <motion.label
                  key={risk.id}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selectedRisks.includes(risk.id)
                      ? categoryColors[risk.category as keyof typeof categoryColors]
                      : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedRisks.includes(risk.id)}
                    onChange={() => onRiskToggle(risk.id)}
                    className="w-4 h-4 rounded border-2 border-white/30 text-blue-500 focus:ring-blue-500/50"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-medium">{risk.name}</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full mr-1 ${
                              i < risk.severity_level ? 'bg-yellow-400' : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-white/60">Niveau {risk.severity_level}</span>
                    </div>
                  </div>
                </motion.label>
              ))}
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-white/60 text-sm">
            {selectedRisks.length} risque{selectedRisks.length !== 1 ? 's' : ''} sélectionné{selectedRisks.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default RiskSelector;