import React, { forwardRef, ForwardRefRenderFunction } from 'react';
import { LINK_AS, LINK_SIZE, ICON_POSITION, ISmartProps } from './types';
import { iconStyles, iconBeforeStyles, iconAfterStyles, wrapperStyle } from './styles';
import { useStyletron } from '../../Themes';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { StyledLinkAsButton, StyledLinkAsAnchor, StyledElementWithCustomStyle } from './view';
import { renderIcon } from './helpers/renderIcon';
import meta from '../../meta-data.json';

export type LinkRef = HTMLAnchorElement | HTMLButtonElement | Element;
export type LinkProps = Omit<ISmartProps, 'css'>;

const LinkComponent: ForwardRefRenderFunction<LinkRef, LinkProps> = (props, ref) => {
  const {
    iconAfter,
    iconBefore,
    tabIndex = 0,
    as = LINK_AS.ANCHOR,
    size = LINK_SIZE.DEFAULT,
    isUnderlined = false,
    iconStyles: iconStylesProp,
    className,
    ...rest
  } = props;

  const [css] = useStyletron();

  const iconRenderProps = {
    size,
    props,
    iconStylesProp,
    iconBeforeStyles,
    iconAfterStyles,
    iconStyles,
    css,
  };

  const commonProps = {
    'data-epo': `epo-link-${meta.version}`,
    part: `epo-link-${meta.version}`,
    tabIndex,
    ...getBaseCustomProps(props),
    ...rest,
    size,
    className: `${css(wrapperStyle())} ${className}`,
    $isUnderlined: isUnderlined,
    children: (
      <>
        {renderIcon({ ...iconRenderProps, icon: iconBefore, position: ICON_POSITION.BEFORE })}
        {props.children}
        {renderIcon({ ...iconRenderProps, icon: iconAfter, position: ICON_POSITION.AFTER })}
      </>
    ),
  };

  switch (as) {
    case LINK_AS.BUTTON:
      return <StyledLinkAsButton ref={ref as React.Ref<HTMLButtonElement>} {...commonProps} />;
    case LINK_AS.ANCHOR:
      return <StyledLinkAsAnchor ref={ref as React.Ref<HTMLAnchorElement>} {...commonProps} />;
    default:
      return <StyledElementWithCustomStyle ref={ref as React.Ref<HTMLAnchorElement>} {...commonProps} />;
  }
};

export const FunctionalRenderedLink: ForwardRefRenderFunction<LinkRef, LinkProps> = (props, ref) => {
  const rootRef = (ref || props['root-ref']) as React.ForwardedRef<LinkRef>;

  const { 'root-ref': _, ...rest } = props;

  return LinkComponent(rest, rootRef);
};

export const Link = forwardRef<LinkRef, LinkProps>(FunctionalRenderedLink);

Link.displayName = 'Link';
