import React from 'react';
import { BackdropProps } from '../types';
import meta from '../../../meta-data.json';

export const Backdrop: React.FC<BackdropProps> = ({ backdrop, backdropStyle, onClose }) => {
  if (!backdrop) return null;

  return <div data-epo={`side-canvas-backdrop-${meta.version}`} className={backdropStyle} onClick={onClose} />;
};
