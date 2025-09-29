import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import type { StyleObject } from 'styletron-react';

interface MobileHeaderSectionItemsProps {
  children: React.ReactNode;
  containerStyles?: StyleObject;
}

export const MobileHeaderSectionItems: React.FC<MobileHeaderSectionItemsProps> = ({ children, containerStyles }) => {
  const [css] = useStyletron();

  return <div className={containerStyles ? css(containerStyles) : undefined}>{children}</div>;
};

MobileHeaderSectionItems.displayName = 'MobileHeaderSectionItems';
