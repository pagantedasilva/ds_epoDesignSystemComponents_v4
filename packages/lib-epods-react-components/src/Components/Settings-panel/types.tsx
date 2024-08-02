import React from 'react';

export interface settingPanelProps {
  mainTitle?: string;
  breadcrumbs?: any[];
  secondLevelList?: React.ReactNode;
  secondaryTitle?: string;
  settingsContent?: React.ReactNode;
  showAutosave?: boolean;
  onAutosaveClick?: (value: boolean) => void;
  onResetSettings?: (e: any) => void;
  onCancel?: (e: any) => void;
  onSave?: (e: any) => void;
  closeable?: boolean;
  onClose?: (e: any) => void;
}
