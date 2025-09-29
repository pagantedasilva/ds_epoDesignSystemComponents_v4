import { ReactNode } from 'react';

export enum EMobileView {
  Root = 'root',
  MegaMenu = 'megaMenu',
  Language = 'language',
}

export interface MobileMenuLayoutProps {
  isOpen: boolean;
  view: EMobileView;
  onClose: () => void;
  onHome: () => void;
  children?: ReactNode;
  content?: {
    root?: () => ReactNode;
    megaMenu?: () => ReactNode;
    language?: () => ReactNode;
  };
}
