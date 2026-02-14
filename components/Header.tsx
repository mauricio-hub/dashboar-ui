'use client';

/**
 * Componente Header
 * Barra superior con título dinámico según la ruta actual,
 * botón de perfil, cambio de idioma y tema
 * Incluye botón hamburguesa para abrir sidebar en móvil
 */

import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const { language, t, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  // Obtener el título de la página según la ruta actual
  const currentTitle = t.pageTitles[pathname] || t.pageTitle;

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 sm:px-6 transition-colors duration-300">
      {/* Lado izquierdo: hamburguesa + título */}
      <div className="flex items-center gap-3">
        {/* Botón hamburguesa visible solo en móvil */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Título dinámico según la ruta */}
        <h2 className="text-lg sm:text-xl font-semibold text-slate-800 dark:text-white truncate">
          {currentTitle}
        </h2>
      </div>

      {/* Controles del header */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Botón para cambiar idioma */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 text-sm font-medium"
          title={language === 'es' ? 'Change to English' : 'Cambiar a Español'}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
          <span className="hidden sm:inline">{language.toUpperCase()}</span>
        </button>

        {/* Botón para cambiar tema */}
        {/* <button
          onClick={toggleTheme}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 text-sm font-medium"
          title={theme === 'light' ? t.theme.dark : t.theme.light}
        >
          {theme === 'light' ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
          <span className="hidden sm:inline">
            {theme === 'light' ? t.theme.light : t.theme.dark}
          </span>
        </button> */}

        {/* Avatar de usuario */}
        <button
          className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
          title={t.profile}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
            JD
          </div>
        </button>
      </div>
    </header>
  );
}
