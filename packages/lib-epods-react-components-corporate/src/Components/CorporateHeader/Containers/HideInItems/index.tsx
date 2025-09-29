import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { hideInItemStyles } from './styles';

interface HideInItemsProps {
  children: React.ReactNode;
}

export const HideInItems: React.FC<HideInItemsProps> = ({ children }) => {
  const [css] = useStyletron();

  return <div className={css(hideInItemStyles)}>{children}</div>;
};
