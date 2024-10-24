import React from 'react';

export type WebAppsHeaderProps = {
  buttonSection?: React.ReactNode;
  onLogoClick?: (event: any) => void;
  onlyDesktopButtonSection?: React.ReactNode;
  onTitleClick?: (event: any) => void;
  title?: string;
  menuButtonLabel?: string;
  overrides?: {
    MenuButton?: {
      component?: React.ReactNode;
    };
    Logo?: {
      component?: React.ReactNode;
    };
    Title?: {
      component?: React.ReactNode;
    };
  };
} & React.ComponentPropsWithRef<any>;
