import React, { useContext, useEffect, useState } from 'react';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';

export const CorporateHeaderNavigationItemLvl3 = React.forwardRef<
  HTMLButtonElement,
  CorporateHeaderNavigationItemProps
>((props, ref) => {
  const { value, notification, onClick } = props;
  const context = useContext(CorporateHeaderMenuContext);
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    setIsSelected(props === context?.selectedItemProps);
  }, [context?.selectedItemProps, props]);

  const itemClick = () => {
    if (isSelected) {
      context?.setSelectedItemProps([]);
    } else {
      context?.setSelectedItemProps(props);
    }
  };

  return (
    <CorporateHeaderNavigationItemView
      ref={ref}
      value={value}
      isSelected={isSelected}
      onClick={() => {
        itemClick();
        onClick?.();
      }}
      notification={notification}
    />
  );
});
