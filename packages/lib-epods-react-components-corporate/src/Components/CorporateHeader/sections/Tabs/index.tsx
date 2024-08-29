import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useContext, useEffect } from 'react';
import { CorporateHeaderMenuContext } from '../../contexts/Menu';
import CorporateHeaderNavigationItemTab from '../../logics/NavigationItemTab';
import { CorporateHeaderNavigationItemProps, CorporateHeaderStandardProps } from '../../types';
import { tabSectionRootStyles } from './styles';

export const CorporateHeaderTabSection = React.forwardRef(
  (props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const context = useContext(CorporateHeaderMenuContext);

    if (!context) {
      throw new Error('CorporateHeaderTabSection must be used within a CorporateHeader');
    }

    useEffect(() => {
      context.setLevel1Items(children);
    }, [children, context]);

    return (
      <div className={`${className} ${css({ ...tabSectionRootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement<CorporateHeaderNavigationItemProps>(child)) {
            return <CorporateHeaderNavigationItemTab ref={ref} originalProps={child.props} />;
          }
          return child;
        })}
      </div>
    );
  }
);
