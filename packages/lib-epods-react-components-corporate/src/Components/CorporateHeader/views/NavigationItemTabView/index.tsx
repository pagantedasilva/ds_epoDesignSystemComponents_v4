import { useStyletron } from '@epo/epods-react-components/src/Themes';
import React from 'react';
import { CorporateHeaderNavigationItemViewProps } from '../../types';
import { notificationStyles } from '../NavigationItemView/styles';
import { rootSelectedStyles, rootStyles, rootUnselectedStyles, textStyles, textWrapperStyles } from './styles';

const CorporateHeaderNavigationItemTabView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
  value,
  isSelected,
  onClick,
  notification,
}) => {
  const [css] = useStyletron();

  return (
    <button
      className={css({ ...rootStyles, ...(isSelected ? rootSelectedStyles : rootUnselectedStyles) })}
      onClick={onClick}
    >
      <div className={css({ ...textWrapperStyles })}>
        <div className={css({ ...textStyles })}>{value}</div>
        {notification && <div className={css(notificationStyles)}>{notification}</div>}
      </div>
    </button>
  );
};

export default CorporateHeaderNavigationItemTabView;
