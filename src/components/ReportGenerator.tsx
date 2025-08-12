import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, ArrowLeft, Loader2 } from 'lucide-react';

interface ReportGeneratorProps {
  onGenerateReport: () => Promise<any>;
  onBack: () => void;
  isVisible: boolean;
  selectedRisksCount: number;
  timeObjective: number;
  selectedCountry: string;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  onGenerateReport,
  onBack,
  isVisible,
  selectedRisksCount,
  timeObjective,
  selectedCountry
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isVisible) return null;

  const handleGenerateReport = async () => {
    if (selectedRisksCount === 0) {
      setError('Veuillez sélectionner au moins un risque');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await onGenerateReport();
      setReport(result);
    } catch (err) {
      setError('Erreur lors de la génération du rapport');
      console.error('Report generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!report) return;

    const element = document.createElement('a');
    const file = new Blob([report.data.content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `rapport-${selectedCountry.toLowerCase()}-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-black/80 backdrop-blur-lg rounded-xl border border-white/20 shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">
                Rapport d'analyse - {selectedCountry}
              </h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/60">
            <span>📊 {selectedRisksCount} risques sélectionnés</span>
            <span>⏱️ Objectif: {timeObjective} an{timeObjective > 1 ? 's' : ''}</span>
            <span>📍 Pays: {selectedCountry}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {!report && !isLoading && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center space-y-6"
            >
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">
                  Prêt à générer votre rapport ?
                </h3>
                <p className="text-white/60">
                  Cliquez sur le bouton ci-dessous pour créer une analyse détaillée
                  basée sur vos sélections.
                </p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-red-500/20 border border-red-400 rounded-lg p-4 text-red-100"
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGenerateReport}
                disabled={isLoading}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FileText className="w-5 h-5 inline mr-2" />
                Générer le rapport
              </motion.button>
            </motion.div>
          )}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">
                  Génération en cours...
                </h3>
                <p className="text-white/60">
                  Analyse des données et création de votre rapport personnalisé
                </p>
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {report && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm font-medium">Rapport généré avec succès</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownload}
                    className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Télécharger</span>
                  </motion.button>
                </div>

                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                  <pre className="text-white/80 text-sm whitespace-pre-wrap leading-relaxed">
                    {report.data.content}
                  </pre>
                </div>

                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setReport(null);
                      setError(null);
                    }}
                    className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-lg font-medium"
                  >
                    Générer un nouveau rapport
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ReportGenerator;