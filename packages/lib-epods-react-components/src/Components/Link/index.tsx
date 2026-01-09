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
      {props.iconBefore && typeof props.iconBefore == 'string' && (
        <MIcon
          icon={props.iconBefore}
          size={size}
          className={css({
            ...iconBeforeStyles(props),
            ...iconStyles(props, iconStylesProp),
          })}
          aria-hidden="true"
          focusable={false}
        />
      )}
      {props.iconBefore && typeof props.iconBefore !== 'string' && props.iconBefore}
      {props.children}
      {props.iconAfter && typeof props.iconAfter === 'string' && (
        <MIcon
          icon={props.iconAfter}
          size={size}
          className={css({
            ...iconAfterStyles(props),
            ...iconStyles({ ...props }, iconStylesProp),
          })}
          aria-hidden="true"
          focusable={false}
        />
      )}
      {props.iconAfter && typeof props.iconAfter !== 'string' && props.iconAfter}
    </Component>
  );
};

export const FunctionalRenderedLink: ForwardRefRenderFunction<typeof _Link, LinkProps & { as?: any }> = (
  props: LinkProps & { as?: any },
  ref
) => {
  const rootRef = ref || props['root-ref'];
  const { 'root-ref': _, ...rest } = props;

  return (
    <_Link {...rest} root-ref={rootRef}>
      {props.children}
    </_Link>
  );
};

export const Link = React.forwardRef(FunctionalRenderedLink);
