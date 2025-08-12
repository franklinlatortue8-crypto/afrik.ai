import React, { useEffect, useRef, useState } from 'react';
import Globe from 'globe.gl';
import { Country } from '../types/api';

interface Globe3DProps {
  countries: Country[];
  onCountryClick: (country: Country) => void;
  selectedCountry: Country | null;
  isZoomedIn: boolean;
}

export const Globe3D: React.FC<Globe3DProps> = ({
  countries,
  onCountryClick,
  selectedCountry,
  isZoomedIn
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);
  const [ready, setReady] = useState(false);

  // Filtrer les pays d'Afrique (idéalement ton API a une propriété continent ou zone)
  const africa = countries.filter(c => c.continent === 'Africa');

  useEffect(() => {
    if (!mountRef.current || africa.length === 0) return;

    const globe = new Globe(mountRef.current, {
      rendererConfig: { antialias: false, alpha: true }
    })
      .backgroundColor('#000000')
      .globeImageUrl(null)
      .bumpImageUrl(null)
      .showAtmosphere(false)
      .showGraticules(false)
      .width(window.innerWidth)
      .height(window.innerHeight);

    globeRef.current = globe;

    const points = africa.map(c => ({
      lat: c.latitude,
      lng: c.longitude,
      size: 0.05,
      color: '#ff6b6b',
      country: c
    }));

    globe
      .pointsData(points)
      .pointAltitude('size')
      .pointColor('color')
      .pointRadius(0.6)
      .pointResolution(6)
      .onPointClick(p => p && onCountryClick(p.country))
      .onPointHover((p: any) => {
        globe.controls().autoRotate = false;
        document.body.style.cursor = p ? 'pointer' : 'default';
      });

    setReady(true);

    const resize = () => globe.width(window.innerWidth).height(window.innerHeight);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (mountRef.current && globe) {
        mountRef.current.removeChild(globe.renderer().domElement);
      }
    };
  }, [africa]);

  useEffect(() => {
    if (globeRef.current && ready) {
      if (selectedCountry) {
        globeRef.current.pointOfView(
          {
            lat: selectedCountry.latitude,
            lng: selectedCountry.longitude,
            altitude: 1.2
          },
          1500
        );
      } else {
        globeRef.current.pointOfView({ lat: 0, lng: 20, altitude: 2.5 }, 1500);
      }
    }
  }, [selectedCountry, ready]);

  return <div ref={mountRef} style={{ width: '100vw', height: '100vh' }} />;
};

export default Globe3D;
