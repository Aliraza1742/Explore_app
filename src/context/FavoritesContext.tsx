import React, { createContext, useContext, useState, ReactNode } from 'react';

type Destination = { id: string; name: string };

type FavoritesContextType = {
  favorites: Destination[];
  addFavorite: (destination: Destination) => void;
  removeFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Destination[]>([]);

  const addFavorite = (destination: Destination) => {
    setFavorites(prev => {
      if (!prev.find(item => item.id === destination.id)) {
        return [...prev, destination];
      }
      return prev;
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};
