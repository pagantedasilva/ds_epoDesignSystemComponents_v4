import { CorporateHeaderMenuProvider } from './Menu';
import React, { ReactNode } from 'react';
import { CorporateHeaderFunctionalProvider } from './Functional';

export const CorporateHeaderContextProvider = ({ children }: { children: ReactNode }) => {
  return (
    <CorporateHeaderMenuProvider>
      <CorporateHeaderFunctionalProvider>{children}</CorporateHeaderFunctionalProvider>
    </CorporateHeaderMenuProvider>
  );
};
