import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Globe3D from './components/Globe3D';
import Header from './components/Header';
import RiskSelector from './components/RiskSelector';
import TimeSlider from './components/TimeSlider';
import ReportGenerator from './components/ReportGenerator';
import { useCountries, useRisks } from './hooks/useApi';
import { apiService } from './services/api';
import { Country, ReportRequest } from './types/api';

function App() {
  const { countries, loading: countriesLoading } = useCountries();
  const { risks, loading: risksLoading } = useRisks();
  
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedRisks, setSelectedRisks] = useState<number[]>([]);
  const [timeObjective, setTimeObjective] = useState<number>(3);
  const [showReport, setShowReport] = useState(false);

  const isZoomedIn = selectedCountry !== null;
  const isLoading = countriesLoading || risksLoading;

  const handleCountryClick = (country: Country) => {
    setSelectedCountry(country);
    setSelectedRisks([]);
    setShowReport(false);
  };

  const handleRiskToggle = (riskId: number) => {
    setSelectedRisks(prev => 
      prev.includes(riskId)
        ? prev.filter(id => id !== riskId)
        : [...prev, riskId]
    );
  };

  const handleGenerateReport = async () => {
    if (!selectedCountry || selectedRisks.length === 0) {
      throw new Error('Country and risks must be selected');
    }

    const reportData: ReportRequest = {
      country: selectedCountry.id,
      risks: selectedRisks,
      time_objective: timeObjective,
    };

    return await apiService.generateReport(reportData);
  };

  const handleBack = () => {
    setSelectedCountry(null);
    setSelectedRisks([]);
    setShowReport(false);
  };

  const handleVoiceClick = () => {
    // Future voice recognition functionality
    console.log('Voice recognition clicked - Feature coming soon!');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-white text-xl">Chargement d'Afrik.ai...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Globe 3D Background */}
      <Globe3D
        countries={countries}
        onCountryClick={handleCountryClick}
        selectedCountry={selectedCountry}
        isZoomedIn={isZoomedIn}
      />

      {/* Header with Title and Voice Button */}
      <Header
        isZoomedIn={isZoomedIn}
        onVoiceClick={handleVoiceClick}
        selectedCountry={selectedCountry?.name}
      />

      {/* Risk Selector - Appears when country is selected */}
      <AnimatePresence>
        <RiskSelector
          risks={risks}
          selectedRisks={selectedRisks}
          onRiskToggle={handleRiskToggle}
          isVisible={isZoomedIn && !showReport}
        />
      </AnimatePresence>

      {/* Time Objective Slider */}
      <AnimatePresence>
        <TimeSlider
          value={timeObjective}
          onChange={setTimeObjective}
          isVisible={isZoomedIn && !showReport}
        />
      </AnimatePresence>

      {/* Generate Report Button */}
      <AnimatePresence>
        {isZoomedIn && !showReport && (
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex space-x-4">
              <button
                onClick={handleBack}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-all duration-300"
              >
                ← Retour
              </button>
              <button
                onClick={() => setShowReport(true)}
                disabled={selectedRisks.length === 0}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Générer le rapport ({selectedRisks.length})
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Report Generator Modal */}
      <AnimatePresence>
        <ReportGenerator
          isVisible={showReport}
          selectedRisksCount={selectedRisks.length}
          timeObjective={timeObjective}
          selectedCountry={selectedCountry?.name || ''}
          onGenerateReport={handleGenerateReport}
          onBack={() => setShowReport(false)}
        />
      </AnimatePresence>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export default App;