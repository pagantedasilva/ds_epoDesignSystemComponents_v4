import React, { isValidElement } from 'react';
import { Link as NeutralLink, LinkRef } from '@epo/epods-react-components/lib/Components/Link';
import { useStyletron } from '../../Themes';
import { linkContentStyle, linkStyle, iconStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { LinkProps, LINK_ICON, LINK_SIZE, LINK_COLOR, LINK_ICON_SIZE } from './types';
import meta from '../../meta-data.json';
import { StyleObject } from 'styletron-react';

const cx = (...classes: (string | undefined)[]) => classes.filter(Boolean).join(' ');

const BaseLink = React.forwardRef<LinkRef, LinkProps & { css: (a: StyleObject) => string }>((props, ref) => {
  const {
    size = LINK_SIZE.DEFAULT,
    color = LINK_COLOR.DEFAULT,
    hasIcon,
    icon,
    className,
    css,
    children,
    ...rest
  } = props;

  return (
    <NeutralLink
      root-ref={ref}
      {...rest}
      iconBefore={hasIcon === LINK_ICON.before ? icon : undefined}
      size={LINK_SIZE[size] ?? size}
      iconStyles={icon ? iconStyles({ size, color }) : undefined}
      className={cx(css(linkStyle(color)), className)}
      rel={rest.target === '_blank' ? 'noopener noreferrer' : undefined}
    >
      <span className={cx(css(linkContentStyle(color)), className)}>{children}</span>
    </NeutralLink>
  );
});

export const Link = React.forwardRef<LinkRef, LinkProps>((props, ref) => {
  const { size = LINK_SIZE.DEFAULT, hasIcon, icon, color = LINK_COLOR.DEFAULT, children } = props;
  const [css] = useStyletron();

  const iconToRender = hasIcon ? (icon ?? 'open_in_new') : undefined;
  const iconClass = css(iconStyles({ size, color }));

  const renderIcon = (icon?: React.ReactNode | string) => {
    if (!icon) return null;
    if (typeof icon === 'string') {
      return (
        <MIcon icon={icon} size={LINK_ICON_SIZE[size]} className={iconClass} aria-hidden="true" focusable={false} />
      );
    }
    if (isValidElement(icon)) return icon;
    return null;
  };

  const linkClass = cx(css(linkStyle(color)), props.className);

  if (hasIcon === LINK_ICON.list && iconToRender) {
    return (
      <span className={cx('d-inline-flex gap-xs2')} data-epo={`epo-link-${meta.version}`}>
        {renderIcon(iconToRender)}
        <BaseLink {...props} css={css} icon={iconToRender} ref={ref} className={linkClass}>
          {children}
        </BaseLink>
      </span>
    );
  }

  return <BaseLink {...props} css={css} icon={iconToRender} ref={ref} className={linkClass} />;
});


Link.displayName = 'Link';
