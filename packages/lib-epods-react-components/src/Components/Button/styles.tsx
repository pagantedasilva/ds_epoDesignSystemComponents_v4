import { ButtonProps } from '.';
import { focusRing, focusRingInset, focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth, marginSize } from '../../Utilities/utils/Theming';
import { SHAPE } from './types';

const getShapeComplex = (scaleA: string, scaleB: string, scaleC: string, scaleD: string) => {
  return {
    borderBottomLeftRadius: scaleA,
    borderBottomRightRadius: scaleB,
    borderTopRightRadius: scaleC,
    borderTopLeftRadius: scaleD,
  };
};

const onlyIcon = (childrenText: any, initProps: ButtonProps) => {
  let enhancers = 0;
  initProps.iconBefore && enhancers++;
  initProps.iconAfter && enhancers++;
  initProps.startEnhancer && enhancers++;
  initProps.endEnhancer && enhancers++;

  return (!childrenText || childrenText === '') && enhancers == 1;
};

export const buttonBaseStyle = () => {
  return {
    ...marginSize('0', '0', '0', '0'),
    fontFamily: 'var(--epods--button-font-family)',
    fontWeight: '100',
    width: 'auto',
    verticalAlign: 'middle',
    ...borderWidth('0'),
    position: 'relative',
    transitionDuration: '0 !important', //TODO: check to remove !important,
    textDecoration: 'none',
    boxShadow: 'none',
    ':hover': {
      cursor: 'pointer',
    },
  };
};

export const buttonSizes = (props: ButtonProps, initProps: ButtonProps, childrenText: any) => {
  const { size = 'default' } = props;
  return {
    fontFamily: 'var(--epods--button-font-family)',
    fontWeight: '100',
    fontSize: 'var(--epods--button-' + size + '-font-size)',
    lineHeight: 'var(--epods--button-' + size + '-line-height)',
    paddingTop: 'var(--epods--button-' + size + '-vertical-padding)', //'var(--epods--topBottom-space-button)',
    paddingBottom: 'var(--epods--button-' + size + '-vertical-padding)',
    paddingLeft:
      size === 'default' && onlyIcon(childrenText, initProps)
        ? 'var(--epods--space-inset-xs2)'
        : `var(--epods--button-${size}-horizontal-padding)`,
    paddingRight:
      size === 'default' && onlyIcon(childrenText, initProps)
        ? 'var(--epods--space-inset-xs2)'
        : `var(--epods--button-${size}-horizontal-padding)`,
    height: `var(--epods--button-${size}-height)`,
    maxWidth: onlyIcon(childrenText, initProps) ? `var(--epods--button-onlyicon-${size}-width)` : `unset`,
    minWidth: onlyIcon(childrenText, initProps) ? `var(--epods--button-onlyicon-${size}-width)` : `unset`,
  };
};

export const shapes = (props: ButtonProps) => {
  const _shape: keyof typeof SHAPE = props.buttonGroupShape || props.buttongroupShape || props.shape || 'default';
  const shapeMap = {
    default: { ...borderRadius('var(--epods--border-radius)') },
    pill: { ...borderRadius('18px') },
    round: { ...borderRadius('var(--epods--border-radius)') },
    square: { ...borderRadius('0px') },
    last: { ...getShapeComplex('0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)', '0px') },
    first: { ...getShapeComplex('var(--epods--border-radius)', '0px', '0px', 'var(--epods--border-radius)') },
    'last-vertical': {
      ...getShapeComplex('var(--epods--border-radius)', 'var(--epods--border-radius)', '0px', '0px'),
    },
    'first-vertical': {
      ...getShapeComplex('0px', '0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)'),
    },
  };
  return shapeMap[_shape] || { ...borderRadius('var(--epods--border-radius)') };
};

export const buttonKinds = (props: ButtonProps, isSelected: boolean) => {
  const _theme = props.theme || 'primary';
  if (props.navigationStyle) {
    return buttonThemeNavigation(props, isSelected);
  }

  switch (_theme) {
    case 'primary':
      return buttonThemePrimary(props, isSelected);
    case 'secondary':
      return buttonThemeGeneric(props, isSelected, 'secondary');
    case 'tertiary':
      return buttonThemeGeneric(props, isSelected, 'tertiary');
    case 'tertiary-phantom':
      return buttonThemePhantomTertiary(props, isSelected);
    case 'toggle':
      return buttonThemeGeneric(props, isSelected, 'toggle');
    case 'toggle-phantom':
      return buttonThemePhantomToggle(props, isSelected);
    case 'minimal':
      return buttonThemeGeneric(props, isSelected, 'minimal');
    case 'outline':
      return buttonThemeOutline(props, isSelected);
    case 'tab':
      return buttonThemeTab(props, isSelected);
    case 'input':
      return buttonThemeInput(props, isSelected);
    case 'inverted':
      return buttonThemeGeneric(props, isSelected, 'inverted');
    case 'minimal-inverted':
      return buttonThemeGeneric(props, isSelected, 'minimal-inverted');
    default:
      return buttonThemePrimary(props, isSelected);
  }
};

const buttonThemePrimary = (props: ButtonProps, isSelected: boolean) => {
  return {
    backgroundColor:
      props.isSelected || isSelected ? 'var(--epods--color-bg-primary-active)' : 'var(--epods--color-bg-primary)',
    color: 'var(--epods--color-text-button)',
    fill: 'var(--epods--color-text-button)',
    ...borderColor('var(--epods--color-border)'),
    ...borderWidth('var(--epods--button-primary-border-width)'),
    ...borderStyle('solid'),
    ':hover': {
      color: 'var(--epods--color-text-button)',
      fill: 'var(--epods--color-text-button)',
      backgroundColor: props.disabled
        ? 'var(--epods--color-bg-primary-disabled)'
        : props.isSelected || isSelected
          ? 'var(--epods--color-bg-primary-active)'
          : 'var(--epods--color-bg-primary-hover)',
      // Note: we need to override the styles on the css framework
      textDecoration: 'none !important',
    },
    ':active': {
      backgroundColor: 'var(--epods--color-bg-primary-active)',
      color: 'var(--epods--color-text-button)',
      fill: 'var(--epods--color-text-button)',
    },
    ':disabled, [aria-disabled="true"]': {
      // Note: we need to use !important here, otherwise when the button
      // has aria-disabled, it will be overwrote by button:hover styles
      // as it has more specificity
      // :hover:not([aria-disabled="true"]) doesn't seem to work either
      backgroundColor: 'var(--epods--color-bg-primary-disabled)',
      color: 'var(--epods--color-text-button)',
      fill: 'var(--epods--color-text-button)',
      cursor: 'default',
    },
    ':focus': props.focusInset ? focusRingInset : focusRing,
    ':visited': {
      color: 'var(--epods--color-text-button)',
    },
  };
};

const buttonThemePhantomTertiary = (props: ButtonProps, isSelected: boolean) => {
  let theme = buttonThemeGeneric(props, isSelected, 'tertiary');
  theme.borderTopColor = 'transparent';
  theme.borderBottomColor = 'transparent';
  theme.borderRightColor = 'transparent';
  theme.borderLeftColor = 'transparent';
  theme.backgroundColor = props.isSelected || isSelected ? 'var(--epods--color-bg-tertiary-active)' : 'transparent';
  theme[':disabled'] = {
    ...theme[':disabled'],
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: 'transparent',
    borderLeftColor: 'transparent',
  };
  theme[':focus'] = props.focusInset ? focusRingInset : focusRing;
  return theme;
};

const buttonThemePhantomToggle = (props: ButtonProps, isSelected: boolean) => {
  let theme = buttonThemeGeneric(props, isSelected, 'toggle');

  theme.backgroundColor = props.isSelected || isSelected ? 'var(--epods--color-bg-toggle-active)' : 'transparent';
  theme.borderTopColor = 'transparent';
  theme.borderBottomColor = 'transparent';
  theme.borderRightColor = 'transparent';
  theme.borderLeftColor = 'transparent';
  theme[':disabled'] = {
    ...theme[':disabled'],
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: 'transparent',
    borderLeftColor: 'transparent',
  };
  return theme;
};

const buttonThemeOutline = (props: ButtonProps, isSelected: boolean) => {
  return {
    ...borderWidth('1px'),
    ...borderStyle('solid'),
    ...borderColor('var(--epods--color-border)'),
    ...borderRadius('0'),
    marginRight: '0px',
    backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-border-active)' : 'white',
    zIndex: props.isSelected || isSelected ? 1 : 0,
    ':hover': {
      backgroundColor: 'var(--epods--color-border)',
    },
    ':active': {
      backgroundColor: 'var(--epods--color-border-active)',
    },
    ':disabled': {
      cursor: 'default',
      backgroundColor: 'white',
      ':hover': {
        backgroundColor: 'white',
      },
    },
    ':focus': props.focusInset ? focusRingInset : focusRing,
  };
};

const buttonThemeTab = (props: ButtonProps, isSelected: boolean) => {
  return {
    backgroundColor: 'transparent',
    color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
    fill: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
    ':hover': {
      color: 'var(--epods--color-text-tab-hover)',
      fill: 'var(--epods--color-text-tab-hover)',
      backgroundColor: 'transparent',
    },
    ':active': {
      color: 'var(--epods--color-text-primary-action)',
      fill: 'var(--epods--color-text-primary-action)',
      backgroundColor: 'transparent',
    },
    ':disabled': {
      cursor: 'default',
      color: 'var(--epods--color-text-tab-disabled)',
      fill: 'var(--epods--color-text-tab-disabled)',
      backgroundColor: 'transparent',
    },
    ':focus': props.focusInset ? focusRingInset : focusRing,
  };
};

const buttonThemeGeneric = (props: ButtonProps, isSelected: boolean, variant: string) => {
  return {
    backgroundColor:
      props.isSelected || isSelected
        ? 'var(--epods--color-bg-' + variant + '-active)'
        : 'var(--epods--color-bg-' + variant + ')',
    color:
      props.isSelected || isSelected
        ? 'var(--epods--color-text-button-' + variant + '-active)'
        : 'var(--epods--color-text-button-' + variant + ')',
    fill:
      props.isSelected || isSelected
        ? 'var(--epods--color-text-button-' + variant + '-active)'
        : 'var(--epods--color-text-button-' + variant + ')',

    ...borderColor('var(--epods--color-border)'),
    ...borderWidth('var(--epods--button-' + variant + '-border-width)'),
    ...borderStyle('solid'),

    ':hover': {
      backgroundColor: props.disabled
        ? 'var(--epods--color-bg-' + variant + '-disabled)'
        : 'var(--epods--color-bg-' + variant + '-hover)',
      // Note: we need to override the styles on the css framework
      textDecoration: 'none !important',
    },
    ':active': {
      backgroundColor: 'var(--epods--color-bg-' + variant + '-active)',
      color: props.disabled
        ? 'var(--epods--color-text-button-' + variant + '-active)'
        : 'var(--epods--color-text-button-' + variant + '-active)',
      fill: props.disabled
        ? 'var(--epods--color-text-button-' + variant + '-active)'
        : 'var(--epods--color-text-button-' + variant + '-active)',
    },
    ':disabled': {
      ...borderColor('var(--epods--color-border-light)'),
      backgroundColor: 'var(--epods--color-bg-' + variant + '-disabled)',
      color: 'var(--epods--color-text-button-' + variant + '-disabled)',
      fill: 'var(--epods--color-text-button-' + variant + '-disabled)',
      cursor: 'default',
    },
    ':focus': props.focusInset ? focusRingInset : focusRing,
    ':visited': {
      color:
        props.isSelected || isSelected
          ? 'var(--epods--color-text-button-' + variant + '-active)'
          : 'var(--epods--color-text-button-' + variant + ')',
    },
  };
};

const buttonThemeNavigation = (props: ButtonProps, isSelected: boolean) => {
  return {
    backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-header-navigation-focus)' : 'transparent',
    color: props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
    fill: props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
    flexGrow: '0',
    flexShrink: '0',
    flexBasis: 'var(--epods-button-theme-navigation-width)',
    width: 'var(--epods-button-theme-navigation-width)',
    height: 'var(--epods-button-theme-navigation-height)',
    ':hover': {
      backgroundColor: 'var(--epods--color-header-navigation-focus)',
    },
    ':active': {
      backgroundColor: 'var(--epods--color-header-navigation-focus)',
      color: 'var(--epods--tab-color-active)',
      fill: 'var(--epods--tab-color-active)',
    },
    ':disabled': {
      backgroundColor: 'transparent',
      cursor: 'default',
      color: 'var(--epods--tab-color-disabled)',
      fill: 'var(--epods--tab-color-disabled)',
    },
    ':focus': props.focusInset
      ? focusRingInset
      : {
          outlineColor: 'var(--epods--color-header-navigation-focus)',
          outlineStyle: 'solid',
          outlineWidth: '2px',
        },
  };
};

const buttonThemeInput = (props: ButtonProps, isSelected: boolean) => {
  let theme = buttonThemeGeneric(props, isSelected, 'tertiary');
  theme.backgroundColor = 'var(--epods--color-bg-tertiary)';
  theme[':hover'].backgroundColor = 'var(--epods--color-bg-tertiary)';
  theme[':active'].backgroundColor = 'var(--epods--color-bg-tertiary)';
  theme[':disabled'].backgroundColor = 'var(--epods--color-bg-tertiary)';
  return theme;
};
