import { useState, useEffect } from 'react';
import { Country, Risk } from '../types/api';
import { apiService } from '../services/api';

export const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await apiService.getCountries();
        setCountries(data);
        setError(null);
      } catch (err) {
        setError('Erreur lors du chargement des pays');
        console.error('Countries fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
};

export const useRisks = () => {
  const [risks, setRisks] = useState<Risk[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRisks = async () => {
      try {
        setLoading(true);
        const data = await apiService.getRisks();
        setRisks(data);
        setError(null);
      } catch (err) {
        setError('Erreur lors du chargement des risques');
        console.error('Risks fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRisks();
  }, []);

  return { risks, loading, error };
};