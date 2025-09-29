import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useContext, useRef, useImperativeHandle } from 'react';
import { CorporateHeaderFunctionalProvider, CorporateHeaderFunctionalContext } from './Contexts/Functional';
import { rootInnerStyles, rootStyles, rootWrapperStyles } from './styles';
import { CorporateHeaderStandardProps, CorporateHeaderProps } from './types';
import {
  CorporateHeaderLogoSection,
  CorporateHeaderSearch,
  CorporateHeaderHamburgerButton,
  CorporateHeaderRootBorderBottom,
} from './Subcomponents';

export const CorporateHeader = React.forwardRef((props: CorporateHeaderProps, ref: ForwardedRef<HTMLElement>) => {
  return (
    <CorporateHeaderFunctionalProvider>
      <CorporateHeaderWithProvider {...props} ref={ref} />
    </CorporateHeaderFunctionalProvider>
  );
});

const CorporateHeaderWithProvider = React.forwardRef(
  (props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const internalRef = useRef<HTMLElement>(null);
    useImperativeHandle(ref, () => {
      if (internalRef.current === null) {
        throw new Error('Internal ref is null');
      }
      return internalRef.current;
    }, []);

    const functionalContext = useContext(CorporateHeaderFunctionalContext);

    if (!functionalContext) {
      throw new Error('CorporateHeader contexts are not properly initialized');
    }

    const { isScrolled } = functionalContext;

    return (
      <nav
        className={css({
          ...rootStyles,
          ...overrides?.style,
        })}
        {...rest}
        ref={internalRef}
      >
        <div className={css(rootWrapperStyles)}></div>
        <div className={css({ display: 'flex', width: '100%', justifyContent: 'center' })}>
          <div
            className={css({
              ...rootInnerStyles,
              ...overrides?.style,
            })}
          >
            {children}
          </div>
        </div>
        <CorporateHeaderRootBorderBottom isScrolled={isScrolled} />
      </nav>
    );
  }
);

export { MobileMenuLayout } from './MobileMenuLayout';
export { MobileHeaderSectionItems } from './Containers/MobileHeaderSectionItems';
export { HideInItems } from './Containers/HideInItems';
export { CorporateHeaderLogoSection, CorporateHeaderSearch, CorporateHeaderHamburgerButton };
