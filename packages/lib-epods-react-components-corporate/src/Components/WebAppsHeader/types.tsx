import React from 'react';

export type WebAppsHeaderProps = {
  provisional?: string;
  buttonSection?: React.ReactNode;
  onlyDesktopButtonSection?: React.ReactNode;
} & React.ComponentPropsWithRef<any>;
