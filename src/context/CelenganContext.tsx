// src/context/CelenganContext.tsx

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Celengan } from '../types/celengan';

interface CelenganContextType {
  celenganList: Celengan[];
  addCelengan: (nama: string, target: number) => void;
  getCelenganById: (id: string) => Celengan | undefined;
  updateBalance: (id: string, nominal: number) => void; // <-- FUNGSI BARU
}

const CelenganContext = createContext<CelenganContextType | null>(null);

export function useCelengan() {
  const context = useContext(CelenganContext);
  if (!context) {
    throw new Error('useCelengan must be used within a CelenganProvider');
  }
  return context;
}

export function CelenganProvider({ children }: { children: ReactNode }) {
  const [celenganList, setCelenganList] = useState<Celengan[]>([
    {
      id: '1',
      nama: 'Beli Sepatu Baru',
      target: 1000000,
      terkumpul: 250000,
    },
  ]);

  const addCelengan = (nama: string, target: number) => {
    const newId = String(Date.now());
    const newCelengan: Celengan = {
      id: newId,
      nama: nama,
      target: target,
      terkumpul: 0,
    };
    setCelenganList((prevList) => [...prevList, newCelengan]);
  };

  const getCelenganById = (id: string) => {
    return celenganList.find((item) => item.id === id);
  };

  // --- FUNGSI BARU: Update Saldo ---
  const updateBalance = (id: string, nominal: number) => {
    setCelenganList((prevList) => 
      prevList.map((item) => {
        if (item.id === id) {
          // Cegah saldo negatif
          const newBalance = item.terkumpul + nominal;
          return { ...item, terkumpul: newBalance < 0 ? 0 : newBalance };
        }
        return item;
      })
    );
  };

  const value = {
    celenganList,
    addCelengan,
    getCelenganById,
    updateBalance, // <-- Export fungsi
  };

  return (
    <CelenganContext.Provider value={value}>
      {children}
    </CelenganContext.Provider>
  );
}