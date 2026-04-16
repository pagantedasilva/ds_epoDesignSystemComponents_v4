import React, { isValidElement } from 'react';
import { Link as NeutralLink, LinkProps as BaseLinkProps } from '@epo/epods-react-components/lib/Components/Link';
import { useStyletron } from '../../Themes';
import { ComponentWithAs } from '@epo/epods-react-components/lib/Utilities/types/As';
import { linkContentStyle, linkStyle, linkWrapperStyle, iconStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { iconSizeMap, linkIcon, LinkProps, sizeMap } from './types';
import meta from '../../meta-data.json';
import { StyleObject } from 'styletron-react';

const BaseLink = React.forwardRef<ComponentWithAs<any, BaseLinkProps>, LinkProps & { css: (a: StyleObject) => string }>(
  (props, ref) => {
    const { size = 'default', hasIcon, icon, className, css, children, ...rest } = props;

    return (
      <NeutralLink
        root-ref={ref}
        {...rest}
        iconBefore={hasIcon === linkIcon.BEFORE ? icon : undefined}
        size={sizeMap[size] ?? size}
        iconStyles={icon ? iconStyles({ size }) : undefined}
        className={[css(linkStyle), className].filter(Boolean).join(' ')}
        rel={rest.target === '_blank' ? 'noopener noreferrer' : undefined}
      >
        <span className={[css(linkContentStyle), className].filter(Boolean).join(' ')}>{children}</span>
      </NeutralLink>
    );
  }
);

export const Link = React.forwardRef<ComponentWithAs<any, BaseLinkProps>, LinkProps>((props, ref) => {
  const { size = 'default', hasIcon, icon } = props;
  const [css] = useStyletron();

  const iconToRender = !!hasIcon ? (icon ?? 'open_in_new') : undefined;

  const renderIcon = (icon: React.ReactNode | string | undefined) => {
    if (!icon) return null;

    if (typeof icon === 'string') {
      return (
        <MIcon
          icon={icon}
          size={iconSizeMap[size]}
          className={css(iconStyles({ size }))}
          aria-hidden="true"
          focusable={false}
        />
      );
    }

    if (isValidElement(icon)) {
      return icon;
    }

    return null;
  };

  const baseLinkElement = <BaseLink {...props} css={css} icon={iconToRender} ref={ref} />;

  const ListLinkElement = (
    <span className={`d-inline-flex ${css(linkWrapperStyle)}`} data-epo={`epo-link-${meta.version}`}>
      {renderIcon(iconToRender)}
      {baseLinkElement}
    </span>
  );

  if (hasIcon === linkIcon.LIST && iconToRender) {
    return ListLinkElement;
  }

  return baseLinkElement;
});
