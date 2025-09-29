import React from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { ModalSize, SizeMap } from './types';

export const HeaderIcon = (size: ModalSize, icon?: string) => {
  const iconSize = `var(--epods--dialog-header-${SizeMap[size]}-icon-size)`;

  return <MIcon icon={icon} size={iconSize} color="var(--epods--dialog-header-icon-color)" />;
};
