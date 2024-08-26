import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemTabView from '../../views/NavigationItemTabView';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';

const CorporateHeaderNavigationItemTab = React.forwardRef(
  (props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { originalProps } = props;
    const menuContext = useContext(CorporateHeaderMenuContext);
    const functionalContext = useContext(CorporateHeaderFunctionalContext);
    const [isSelected, setIsSelected] = useState(false);

    useEffect(() => {
      if (originalProps.children) {
        setIsSelected(originalProps.value === menuContext?.selectedLevel1Props?.value);
      } else {
        setIsSelected(originalProps.value === menuContext?.selectedItemProps?.value);
      }
    }, [menuContext?.selectedItemProps, menuContext?.selectedLevel1Props, props]);

    const itemClick = () => {
      originalProps.children && menuContext?.setSelectedLevel1Props(originalProps);
      !originalProps.children && menuContext?.setSelectedLevel1Props([]);
      menuContext?.setSelectedLevel2Props([]);
      menuContext?.setSelectedItemProps(originalProps);
      if (!originalProps.children) {
        functionalContext?.isOpened && functionalContext?.setIsOpened(false);
      } else {
        functionalContext?.setIsOpened(true);
      }
    };

    return (
      <CorporateHeaderNavigationItemTabView
        ref={ref}
        value={originalProps.value}
        isSelected={isSelected}
        hasChildren={!!originalProps.children}
        onClick={() => {
          itemClick();
          originalProps.onClick?.();
        }}
        notification={originalProps.notification}
      />
    );
  }
);

export default CorporateHeaderNavigationItemTab;
