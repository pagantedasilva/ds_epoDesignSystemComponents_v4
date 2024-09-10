import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { useContext, useEffect, useRef } from 'react';
import { Button } from '../../../Button';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';
import { CorporateHeaderNavigationItemLvl2 } from '../../logics/NavigationItemLvl2';
import { CorporateHeaderNavigationItemLvl2Left } from '../../logics/NavigationItemLvl2Left';
import { CorporateHeaderNavigationItemLvl2Right } from '../../logics/NavigationItemLvl2Right';
import { CorporateHeaderStandardProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';
import {
  closedRootStyles,
  contentWrapperStyles,
  hideMenu1Styles,
  hideMenu3Styles,
  hideMenuStyles,
  level2ChildrenListStyles,
  level2ChildrenWrapperStyles,
  level2RightStyles,
  menuCommonStyles,
  openedRootStyles,
  rootStyles,
  showMenu1Styles,
  showMenu3Styles,
  showMenuStyles,
  closeButtonXLStyles,
} from './styles';

export const CorporateHeaderMenu: React.FC<CorporateHeaderStandardProps> = () => {
  const [css] = useStyletron();
  const menuContext = useContext(CorporateHeaderMenuContext);
  const functionalContext = useContext(CorporateHeaderFunctionalContext);
  const menuRef = useRef<HTMLDivElement>(null);

  if (!menuContext || !functionalContext) {
    throw new Error('CorporateHeaderMenu must be used within a CorporateHeader');
  }

  const { isOpened } = functionalContext;
  const { setSelectedMenu, level1Items, selectedLevel1Props, selectedLevel2Props } = menuContext;

  useEffect(() => {
    let openedMenu = 1;
    if (selectedLevel2Props?.children) {
      openedMenu = 3;
    } else if (selectedLevel1Props?.children) {
      openedMenu = 2;
    }
    setSelectedMenu(openedMenu);
  }, [level1Items, selectedLevel1Props, selectedLevel2Props]);

  useEffect(() => {
    if (isOpened && menuRef.current) {
      const focusableElements = menuRef.current.querySelectorAll(
        'a, button, input, [tabindex]:not([tabindex="-1"])'
      ) as NodeListOf<HTMLElement>;
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }
  }, [isOpened]);

  return (
    <div
      className={css({
        ...rootStyles,
        ...(isOpened ? openedRootStyles : closedRootStyles),
      })}
      ref={menuRef}
      {...{ inert: !isOpened ? '' : undefined }}
    >
      <div className={css({ ...contentWrapperStyles })}>
        <CorporateHeaderMenuLevel1 />
        <CorporateHeaderMenuLevel2 />
        <CorporateHeaderMenuLevel3 />
        <CloseButtonXL />
      </div>
    </div>
  );
};

const CorporateHeaderMenuLevel1: React.FC<CorporateHeaderStandardProps> = () => {
  const [css] = useStyletron();
  const context = useContext(CorporateHeaderMenuContext);

  if (!context) {
    throw new Error('CorporateHeaderMenuLevel1 must be used within a CorporateHeader');
  }

  const { level1Items } = context;

  return (
    <div
      className={css({
        ...menuCommonStyles,
        ...(context.selectedMenu === 1 ? showMenu1Styles : hideMenu1Styles),
      })}
    >
      {level1Items}
    </div>
  );
};

const CorporateHeaderMenuLevel2: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
  const [css] = useStyletron();
  const context = useContext(CorporateHeaderMenuContext);

  if (!context) {
    throw new Error('CorporateHeaderMenuLevel2 must be used within a CorporateHeader');
  }

  const { selectedLevel1Props } = context;

  const onPreviousClick = () => {
    context.setSelectedLevel1Props([]);
    context.setSelectedLevel2Props([]);
  };

  const NavigationItemLvl2Components = React.Children.map(selectedLevel1Props?.children, (child) => {
    if (child.type === CorporateHeaderNavigationItemLvl2) {
      return child;
    }
    return null;
  });

  const NavigationItemLvl2LeftComponent = React.Children.map(selectedLevel1Props?.children, (child) => {
    if (child.type === CorporateHeaderNavigationItemLvl2Left) {
      return child;
    }
    return null;
  });

  const NavigationItemLvl2RightComponent = React.Children.map(selectedLevel1Props?.children, (child) => {
    if (child.type === CorporateHeaderNavigationItemLvl2Right) {
      return child;
    }
    return null;
  });

  return (
    <>
      {selectedLevel1Props?.children && (
        <div
          className={css({
            ...menuCommonStyles,
            ...(context.selectedMenu === 2 ? showMenuStyles : hideMenuStyles),
          })}
        >
          {selectedLevel1Props?.value && (
            <CorporateHeaderNavigationItemView
              value={selectedLevel1Props?.value}
              isPrevious
              onClick={onPreviousClick}
              notification={selectedLevel1Props?.notification}
            />
          )}
          <div className={css({ ...level2ChildrenWrapperStyles })}>
            {NavigationItemLvl2LeftComponent}
            <div className={css({ ...level2ChildrenListStyles })}>{NavigationItemLvl2Components}</div>
            {context.selectedMenu !== 3 && NavigationItemLvl2RightComponent}
            {context.selectedMenu === 3 && (
              <div className={css({ ...level2RightStyles })}>{context.selectedLevel2Props?.children}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

const CorporateHeaderMenuLevel3: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
  const [css] = useStyletron();
  const context = useContext(CorporateHeaderMenuContext);

  if (!context) {
    throw new Error('CorporateHeaderMenuLevel3 must be used within a CorporateHeader');
  }

  const { selectedLevel2Props } = context;

  const onPreviousClick = () => {
    context.setSelectedLevel2Props([]);
  };

  return (
    <>
      {selectedLevel2Props?.children && (
        <div
          className={css({
            ...menuCommonStyles,
            ...(context.selectedMenu === 3 ? showMenu3Styles : hideMenu3Styles),
          })}
        >
          {selectedLevel2Props?.value && (
            <CorporateHeaderNavigationItemView
              value={selectedLevel2Props?.value}
              isPrevious
              onClick={onPreviousClick}
              notification={selectedLevel2Props?.notification}
            />
          )}
          <div>{selectedLevel2Props?.children}</div>
        </div>
      )}
    </>
  );
};

const CloseButtonXL: React.FC<CorporateHeaderStandardProps> = () => {
  const [css] = useStyletron();
  const functionalContext = useContext(CorporateHeaderFunctionalContext);

  if (!functionalContext) {
    throw new Error('CorporateHeaderMenuLevel3 must be used within a CorporateHeader');
  }

  return (
    <div
      className={css({
        ...closeButtonXLStyles,
      })}
    >
      <Button
        theme="minimal"
        aria-label="Close button"
        iconBefore="close"
        onClick={() => functionalContext.setIsOpened((lastState) => !lastState)}
      />
    </div>
  );
};
