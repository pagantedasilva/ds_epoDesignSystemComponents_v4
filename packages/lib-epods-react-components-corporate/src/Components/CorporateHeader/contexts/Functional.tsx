import React, { createContext, ReactNode, useEffect, useMemo, useState } from 'react';

export const CorporateHeaderFunctionalContext = createContext<{
  isOpened: boolean;
  setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
  isScrolled: boolean;
  setIsScrolled: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

export const CorporateHeaderFunctionalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpened, setIsOpened] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const value = useMemo(() => ({ isOpened, setIsOpened, isScrolled, setIsScrolled }), [isOpened, isScrolled]);

  return (
    <CorporateHeaderFunctionalContext.Provider value={value}>{children}</CorporateHeaderFunctionalContext.Provider>
  );
};
