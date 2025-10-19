import React, { ForwardRefRenderFunction } from 'react';
import { ISmartProps } from './types';
import { iconStyles, iconBeforeStyles, iconAfterStyles, StyledLink, wrapperStyle } from './styles';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';
import { ComponentWithAs } from '../../Utilities/types/As';
import { StyletronComponent } from 'styletron-react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { StyledLinkAsButton, StyledElementWithCustomStyle } from './view';
import meta from '../../meta-data.json';

export type LinkProps = Omit<ISmartProps, 'css'>;

const _Link: ComponentWithAs<any, LinkProps> = (props) => {
  const {
    iconAfter,
    iconBefore,
    tabIndex = 0,
    as = 'a',
    size = 'default',
    iconStyles: iconStylesProp,
    ...rest
  } = props;
  const [css, theme]: any = useStyletron();

  let Component: StyletronComponent<any, any>;

  const renderIcon = (icon: string | React.ReactNode, position: 'before' | 'after') => {
    if (typeof icon === 'string') {
      return (
        <MIcon
          icon={icon}
          size={size}
          className={css({
            ...(position === 'before' ? iconBeforeStyles(rest) : iconAfterStyles(rest)),
            ...iconStyles({ ...rest, disabled: rest.disabled }, iconStylesProp),
          })}
          aria-hidden="true"
          focusable={false}
        />
      );
    }

    return icon;
  };

  switch (as) {
    case 'a':
      Component = StyledLink;
      break;
    case 'button':
      Component = StyledLinkAsButton;
      break;
    default:
      Component = StyledElementWithCustomStyle({ size, theme });
      break;
  }

  return (
    <Component
      data-epo={`epo-link-${meta.version}`}
      part={`epo-link-${meta.version}`}
      tabIndex={tabIndex}
      ref={props['root-ref']}
      {...getBaseCustomProps(props)}
      {...rest}
      size={size}
      className={`${css(wrapperStyle())} ${props.className}`}
    >
      {iconBefore && renderIcon(iconBefore, 'before')}
      {props.children}
      {iconAfter && renderIcon(iconAfter, 'after')}
    </Component>
  );
};

export const FunctionalRenderedLink: ForwardRefRenderFunction<typeof _Link, LinkProps & { as?: any }> = (
  props: LinkProps & { as?: any },
  ref
) => (
  <_Link {...props} root-ref={ref}>
    {props.children}
  </_Link>
);

export const Link = React.forwardRef(FunctionalRenderedLink);
