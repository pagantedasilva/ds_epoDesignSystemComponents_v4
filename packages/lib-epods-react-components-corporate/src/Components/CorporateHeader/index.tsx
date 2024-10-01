import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { createContext, ForwardedRef, useContext, useEffect, useRef, useImperativeHandle } from 'react';
import { CorporateHeaderContextProvider } from './contexts/ContextProvider';
import { CorporateHeaderMenuContext } from './contexts/Menu';
import { CorporateHeaderFunctionalContext } from './contexts/Functional';
import { CorporateHeaderMenu } from './sections/Menu';
import { rootInnerStyles, rootStyles, rootWrapperStyles } from './styles';
import { CorporateHeaderNavigationItemProps, CorporateHeaderStandardProps, CorporateHeaderProps } from './types';
import CorporateHeaderRootBorderBottom from './views/RootBorderBottom';
import { CorporateHeaderMenuButtons } from './sections/Menu/Buttons';
import CorporateHeaderHamburgerButton from './views/HamburgerButton';

export const CorporateHeaderContext = createContext<{
  isOpened: boolean;
  setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
  isScrolled: boolean;
  setIsScrolled: React.Dispatch<React.SetStateAction<boolean>>;
  selectedMenu: number;
  setSelectedMenu: React.Dispatch<React.SetStateAction<number>>;
  selectedItemProps?: CorporateHeaderNavigationItemProps | null;
  setSelectedItemProps: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps | null>>;
  level1Items?: CorporateHeaderNavigationItemProps;
  setLevel1Items: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
  selectedLevel1Props?: CorporateHeaderNavigationItemProps;
  setSelectedLevel1Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
  selectedLevel2Props?: CorporateHeaderNavigationItemProps;
  setSelectedLevel2Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
} | null>(null);

export const CorporateHeader = React.forwardRef((props: CorporateHeaderProps, ref: ForwardedRef<HTMLElement>) => {
  return (
    <CorporateHeaderContextProvider>
      <CorporateHeaderWithProvider {...props} ref={ref} />
    </CorporateHeaderContextProvider>
  );
});

export const CorporateHeaderWithProvider = React.forwardRef(
  (props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, menuButtonLabel, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const internalRef = useRef<HTMLElement>(null);
    useImperativeHandle(ref, () => {
      if (internalRef.current === null) {
        throw new Error('Internal ref is null');
      }
      return internalRef.current;
    }, []);

    const functionalContext = useContext(CorporateHeaderFunctionalContext);
    const menuContext = useContext(CorporateHeaderMenuContext);

    if (!functionalContext || !menuContext) {
      throw new Error('CorporateHeader contexts are not properly initialized');
    }

    const { isOpened, setIsOpened, isScrolled } = functionalContext;
    const {
      level1Items,
      setSelectedMenu,
      setSelectedItemProps,
      setLevel1Items,
      setSelectedLevel1Props,
      setSelectedLevel2Props,
    } = menuContext;

    useEffect(() => {
      if (isOpened === false) {
        setTimeout(() => {
          setSelectedMenu(0);
          setSelectedItemProps(null);
          setLevel1Items([]);
          setSelectedLevel1Props([]);
          setSelectedLevel2Props([]);
        }, 500);
      }
    }, [isOpened]);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        internalRef &&
        'current' in internalRef &&
        internalRef.current &&
        !internalRef.current.contains(event.target as Node)
      ) {
        setIsOpened(false);
      }
    };

    useEffect(() => {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    return (
      <nav
        className={`${className} ${css({
          ...rootStyles,
          ...overrides?.style,
        })}`}
        {...rest}
        ref={internalRef}
      >
        <div className={css({ ...rootWrapperStyles })}></div>
        <div className={css({ display: 'flex', width: '100%', justifyContent: 'center' })}>
          <div
            className={`${css({
              ...rootInnerStyles,
              ...overrides?.style,
            })}`}
          >
            {children}
          </div>
          {level1Items.length > 0 && (
            <CorporateHeaderHamburgerButton
              ariaLabel={menuButtonLabel}
              opened={isOpened}
              scrolled={isScrolled}
              onToggle={() => setIsOpened((lastState) => !lastState)}
            />
          )}
        </div>
        {level1Items.length > 0 && (
          <>
            <CorporateHeaderMenu />
            <CorporateHeaderMenuButtons />
          </>
        )}
        <CorporateHeaderRootBorderBottom isScrolled={isScrolled} />
      </nav>
    );
  }
);

export { CorporateHeaderNavigationItemLvl1 } from './logics/NavigationItemLvl1';
export { CorporateHeaderNavigationItemLvl2 } from './logics/NavigationItemLvl2';
export { CorporateHeaderNavigationItemLvl2Left } from './logics/NavigationItemLvl2Left';
export { CorporateHeaderNavigationItemLvl2Right } from './logics/NavigationItemLvl2Right';
export { CorporateHeaderNavigationItemLvl3 } from './logics/NavigationItemLvl3';
export { CorporateHeaderButtonSection } from './sections/Button';
export { CorporateHeaderHideInMenuButtons } from './sections/Button/HideInMenu';
export { CorporateHeaderLogoSection } from './sections/Logo';
export { CorporateHeaderTabSection } from './sections/Tabs';
export { CorporateHeaderSearch } from './subcomponents/Search';
