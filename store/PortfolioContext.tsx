
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface PortfolioContextType {
  visitedSections: Set<string>;
  markSectionVisited: (section: string) => void;
  progress: number;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set());
  const totalSections = 6;

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_visited');
    if (saved) {
      setVisitedSections(new Set(JSON.parse(saved)));
    }
  }, []);

  const markSectionVisited = (section: string) => {
    setVisitedSections(prev => {
      const next = new Set(prev).add(section);
      localStorage.setItem('portfolio_visited', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const progress = Math.round((visitedSections.size / totalSections) * 100);

  return (
    <PortfolioContext.Provider value={{ visitedSections, markSectionVisited, progress }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used within PortfolioProvider');
  return context;
};
