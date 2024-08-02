import React, { useContext, useEffect, useState } from 'react';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';

const CorporateHeaderNavigationItemLvl2 = React.forwardRef<HTMLButtonElement, CorporateHeaderNavigationItemProps>(
  (props, ref) => {
    const { children, value, notification, onClick } = props;
    const context = useContext(CorporateHeaderMenuContext);
    const [isSelected, setIsSelected] = useState(false);

    useEffect(() => {
      if (children) {
        setIsSelected(value === context?.selectedLevel2Props?.value);
      } else {
        setIsSelected(props === context?.selectedItemProps);
      }
    }, [context?.selectedItemProps, context?.selectedLevel2Props, props]);

    const itemClick = () => {
      if (isSelected) {
        setIsSelected(false);
        context?.setSelectedLevel2Props([]);
        context?.setSelectedItemProps([]);
      } else {
        children && context?.setSelectedLevel2Props(props);
        !children && context?.setSelectedLevel2Props([]);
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

export default CorporateHeaderNavigationItemLvl2;
