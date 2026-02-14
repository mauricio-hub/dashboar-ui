'use client';

/**
 * Componente reutilizable StatsCard
 * Tarjeta de métrica con icono, etiqueta y valor
 * Usado en todas las páginas del dashboard para mostrar KPIs
 */

import React from 'react';

// Mapeo de colores disponibles para las tarjetas
const colorMap = {
  emerald: {
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-900/20',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  blue: {
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-900/20',
    text: 'text-blue-600 dark:text-blue-400',
  },
  violet: {
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-900/20',
    text: 'text-violet-600 dark:text-violet-400',
  },
  amber: {
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-900/20',
    text: 'text-amber-600 dark:text-amber-400',
  },
  red: {
    bgLight: 'bg-red-50',
    bgDark: 'dark:bg-red-900/20',
    text: 'text-red-600 dark:text-red-400',
  },
  cyan: {
    bgLight: 'bg-cyan-50',
    bgDark: 'dark:bg-cyan-900/20',
    text: 'text-cyan-600 dark:text-cyan-400',
  },
};

export type CardColor = keyof typeof colorMap;

interface StatsCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: CardColor;
}

export default function StatsCard({ label, value, icon, color }: StatsCardProps) {
  const colors = colorMap[color];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <div className={`p-2 rounded-lg ${colors.bgLight} ${colors.bgDark}`}>
          <span className={colors.text}>{icon}</span>
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-800 dark:text-white">
        {value}
      </p>
    </div>
  );
}

