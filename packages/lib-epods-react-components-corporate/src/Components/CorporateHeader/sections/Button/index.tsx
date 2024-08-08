import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, ReactNode, useContext, useEffect, useState } from 'react';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import { CorporateHeaderStandardProps } from '../../types';
import { CorporateHeaderHideInMenuButtons } from './HideInMenu';
import { hideInMenuStyles, rootStyles } from './styles';

export const CorporateHeaderButtonSection = React.forwardRef(
  (props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const [shownButtons, setShownButtons] = useState<ReactNode[]>([]);
    const functionalContext = useContext(CorporateHeaderFunctionalContext);
    const menuContext = useContext(CorporateHeaderMenuContext);

    if (!functionalContext || !menuContext) {
      throw new Error('CorporateHeaderButtonSection must be used within a CorporateHeader');
    }

    const { menuButtons, setMenuButtons } = menuContext;

    useEffect(() => {
      const shown: ReactNode[] = [];
      const hidden: ReactNode[] = [];

      React.Children.toArray(children).forEach((child) => {
        if (React.isValidElement(child)) {
          if (child.type === CorporateHeaderHideInMenuButtons) {
            hidden.push(...React.Children.toArray(child.props.children));
          } else {
            shown.push(child);
          }
        }
      });

      setShownButtons(shown);
      setMenuButtons(hidden);
    }, []);

    return (
      <div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
        {shownButtons}
        <div className={css({ ...hideInMenuStyles })}>{menuButtons}</div>
      </div>
    );
  }
);
