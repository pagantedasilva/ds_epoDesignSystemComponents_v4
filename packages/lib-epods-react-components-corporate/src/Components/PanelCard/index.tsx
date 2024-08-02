import React, { ForwardedRef } from 'react';

import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { marginSize } from '@epo/epods-react-components/src/Utilities/utils/Theming';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

import { footerRootStyles, getThemebackground, headerRootStyles, rootStyles } from './styles';
import { PanelCardBodyProps, PanelCardFooterProps, PanelCardHeaderProps, PanelCardProps } from './types';

export const PanelCard = React.forwardRef((props: PanelCardProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, className, theme = 'default', overrides, ...rest } = props;
  const [css] = useStyletron();
  const _theme = getThemebackground(theme);

  return (
    <div
      {...rest}
      ref={ref}
      className={`${className || ''} ${css({
        ...rootStyles,
        ..._theme,
        ...overrides?.style,
      })}`}
    >
      {children}
    </div>
  );
});

export const PanelCardHeader = React.forwardRef((props: PanelCardHeaderProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, headerIcon, className, iconColor, overrides, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div
      className={`${className || ''} ${css({
        ...headerRootStyles,
        ...overrides?.Root?.style,
      })}`}
      {...rest}
      ref={ref}
    >
      {headerIcon && (
        <MIcon
          icon={headerIcon}
          size={'var(--epods--panelcard-header-icon-size)'}
          color={iconColor || 'var(--epods--panelcard-header-icon-color)'}
          className={css({ ...overrides?.Icon?.style })}
          {...overrides?.Icon?.props}
        />
      )}
      <h4
        className={css({
          ...marginSize('0', '0', '0', '0'),
          ...overrides?.Title?.style,
        })}
        {...overrides?.Title?.props}
      >
        {children}
      </h4>
    </div>
  );
});

export const PanelCardBody = React.forwardRef((props: PanelCardBodyProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, ...rest } = props;

  return (
    <div {...rest} ref={ref}>
      {children}
    </div>
  );
});

export const PanelCardFooter = React.forwardRef((props: PanelCardFooterProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, className, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div className={`${className || ''} ${css({ ...footerRootStyles })}`} {...rest} ref={ref}>
      {children}
    </div>
  );
});
