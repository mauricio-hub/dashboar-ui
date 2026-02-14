'use client';

/**
 * Página de Configuración
 * Permite editar perfil de usuario simulado y preferencias de tema/idioma
 * Los cambios de tema e idioma funcionan en tiempo real
 */

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function ConfiguracionPage() {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Estado del formulario de perfil (simulado)
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@ventasplus.com');
  const [showSaved, setShowSaved] = useState(false);

  /**
   * Simula guardar los cambios del perfil
   */
  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl">
      {/* Sección: Perfil de Usuario */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
          {t.configuracion.userProfile}
        </h3>

        <div className="space-y-4">
          {/* Campo: Nombre */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              {t.configuracion.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            />
          </div>

          {/* Campo: Email */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              {t.configuracion.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Sección: Preferencias */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
          {t.configuracion.preferences}
        </h3>

        <div className="space-y-5">
          {/* Preferencia: Idioma */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-white">
                {t.configuracion.language}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'es' ? t.configuracion.spanish : t.configuracion.english}
              </p>
            </div>
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              {language === 'es' ? 'EN — English' : 'ES — Español'}
            </button>
          </div>

          {/* Separador */}
          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* Preferencia: Tema */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-white">
                {t.configuracion.theme}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {theme === 'light' ? t.configuracion.lightTheme : t.configuracion.darkTheme}
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-sm font-medium flex items-center gap-2"
            >
              {theme === 'light' ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                  {t.configuracion.darkTheme}
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  {t.configuracion.lightTheme}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Botón guardar */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors duration-200 shadow-sm"
        >
          {t.configuracion.saveChanges}
        </button>

        {/* Mensaje de confirmación */}
        {showSaved && (
          <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium animate-pulse">
            ✓ {t.configuracion.saved}
          </span>
        )}
      </div>
    </div>
  );
}

