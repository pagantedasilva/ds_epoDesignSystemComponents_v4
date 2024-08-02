import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';

const CorporateHeaderNavigationItemLvl1 = React.forwardRef<HTMLButtonElement, CorporateHeaderNavigationItemProps>(
  (props, ref) => {
    const { children, value, notification, onClick } = props;
    const context = useContext(CorporateHeaderMenuContext);
    const [isSelected, setIsSelected] = useState(false);

    useEffect(() => {
      if (children) {
        setIsSelected(value === context?.selectedLevel1Props?.value);
      } else {
        setIsSelected(props === context?.selectedItemProps);
      }
    }, [context?.selectedItemProps, context?.selectedLevel1Props, props]);

    const itemClick = () => {
      if (isSelected) {
        setIsSelected(false);
        !children && context?.setSelectedLevel1Props([]);
        context?.setSelectedLevel2Props([]);
        context?.setSelectedItemProps([]);
      } else {
        children && context?.setSelectedLevel1Props(props);
        !children && context?.setSelectedLevel1Props([]);
        context?.setSelectedLevel2Props([]);
        context?.setSelectedItemProps(props);
      }
    };

    return (
      <CorporateHeaderNavigationItemView
        ref={ref}
        value={value}
        isSelected={isSelected}
        hasChildren={!!children}
        onClick={() => {
          itemClick();
          onClick?.();
        }}
        notification={notification}
      />
    );
  }
);

export default CorporateHeaderNavigationItemLvl1;
