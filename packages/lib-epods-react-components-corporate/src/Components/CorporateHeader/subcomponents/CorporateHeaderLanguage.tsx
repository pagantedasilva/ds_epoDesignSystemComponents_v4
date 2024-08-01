import React, { ForwardedRef } from 'react';
import { CorporateHeaderStandardProps, MenuItemProps } from '../types';
import { Button } from '../../Button';
import { useStyletron } from '@epo/epods-react-components/src/Themes';

const rootStyles = {};

type CorporateHeaderLanguageProps = CorporateHeaderStandardProps & MenuItemProps;

export const CorporateHeaderLanguage = React.forwardRef(
  (props: CorporateHeaderLanguageProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className = '', overrides, hideInMenu, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div
        className={`${className} ${css({
          ...rootStyles,
          ...overrides?.style,
        })}`}
        {...rest}
        ref={ref}
      >
        <Button theme="minimal" iconBefore="language" />
      </div>
    );
  }
);
