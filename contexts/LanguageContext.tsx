'use client';

/**
 * Contexto para el manejo del idioma (español/inglés)
 * Permite cambiar el idioma en toda la aplicación
 * Guarda la preferencia en localStorage
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations, Language, Translations } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

/**
 * Proveedor del contexto de idioma
 * Maneja el estado del idioma y proporciona las traducciones
 */
export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('es');
  const [mounted, setMounted] = useState(false);

  // Cargar idioma guardado al montar el componente
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
    setMounted(true);
  }, []);

  // Guardar idioma en localStorage cuando cambia
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('language', language);
    }
  }, [language, mounted]);

  /**
   * Alterna entre español e inglés
   */
  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'es' ? 'en' : 'es'));
  };

  // Obtener traducciones del idioma actual
  const t = translations[language];

  // Evitar flash de contenido incorrecto durante hidratación
  if (!mounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook para usar el contexto de idioma
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe usarse dentro de LanguageProvider');
  }
  return context;
}

