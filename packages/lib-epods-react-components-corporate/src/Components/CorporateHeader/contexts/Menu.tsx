import React, { createContext, ReactNode, useMemo, useState } from 'react';
import { CorporateHeaderNavigationItemProps } from '../types';

export const CorporateHeaderMenuContext = createContext<{
  selectedMenu: number;
  setSelectedMenu: React.Dispatch<React.SetStateAction<number>>;
  selectedItemProps?: CorporateHeaderNavigationItemProps | null;
  setSelectedItemProps: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps | null>>;
  level1Items?: CorporateHeaderNavigationItemProps;
  setLevel1Items: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
  selectedLevel1Props?: CorporateHeaderNavigationItemProps;
  setSelectedLevel1Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
  selectedLevel2Props?: CorporateHeaderNavigationItemProps;
  setSelectedLevel2Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
  menuButtons?: ReactNode[];
  setMenuButtons: React.Dispatch<React.SetStateAction<ReactNode[]>>;
} | null>(null);

export const CorporateHeaderMenuProvider = ({ children }: { children: ReactNode }) => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [selectedItemProps, setSelectedItemProps] = useState<CorporateHeaderNavigationItemProps | null>(null);
  const [level1Items, setLevel1Items] = useState<CorporateHeaderNavigationItemProps>([]);
  const [selectedLevel1Props, setSelectedLevel1Props] = useState<CorporateHeaderNavigationItemProps>([]);
  const [selectedLevel2Props, setSelectedLevel2Props] = useState<CorporateHeaderNavigationItemProps>([]);
  const [menuButtons, setMenuButtons] = useState<ReactNode[]>([]);

  const value = useMemo(
    () => ({
      selectedMenu,
      setSelectedMenu,
      selectedItemProps,
      setSelectedItemProps,
      level1Items,
      setLevel1Items,
      selectedLevel1Props,
      setSelectedLevel1Props,
      selectedLevel2Props,
      setSelectedLevel2Props,
      menuButtons,
      setMenuButtons,
    }),
    [selectedMenu, selectedItemProps, level1Items, selectedLevel1Props, selectedLevel2Props, menuButtons]
  );

  return <CorporateHeaderMenuContext.Provider value={value}>{children}</CorporateHeaderMenuContext.Provider>;
};
