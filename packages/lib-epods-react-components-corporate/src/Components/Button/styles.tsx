import { ButtonProps, ICON_BUTTON_SIZE } from './types';

export const buttonStyles = (props: ButtonProps) => {
  const { size = 'medium' } = props;

  return {
    onlyIconsWidth: props.onlyIcon
      ? {
          width: 'var(--epods--button-onlyicon-' + ICON_BUTTON_SIZE[size] + '-width)',
          ...(props.onlyIcon && size === 'tiny' ? { padding: '10px' } : {}),
        }
      : {},

    roundedIconButton:
      props.shape == 'circular'
        ? { borderRadius: 'var(--epods--button-onlyicon-' + ICON_BUTTON_SIZE[size] + '-width)' }
        : {},
  };
};

const buttonThemePrimary = () => {
  return {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-primary-blue-40)',
    },
  };
};

const buttonThemeSecondary = () => {
  return {
    ':disabled': {
      backgroundColor: 'var(--epods--color-corporate-cool-grey-78)',
    },
  };
};

export const buttonKinds = (props: ButtonProps) => {
  const _theme = props.theme || 'primary';

  switch (_theme) {
    case 'primary':
      return buttonThemePrimary();
    case 'secondary':
      return buttonThemeSecondary();
    default:
      return buttonThemePrimary();
  }
};
