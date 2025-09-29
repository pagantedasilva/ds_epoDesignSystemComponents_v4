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

const buttonThemes = {
  primary: {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-primary-blue-40)',
    },
  },
  secondary: {
    ':disabled': {
      backgroundColor: 'var(--epods--color-corporate-cool-grey-78)',
    },
  },
  tertiary: {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-cool-grey-78)',
    },
  },
  minimal: {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-cool-grey-78)',
    },
  },
  inverted: {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-neutral-white-transparent-60)',
    },
  },
  'minimal-inverted': {
    ':active': {
      backgroundColor: 'var(--epods--color-corporate-neutral-white-transparent-15)',
    },
    ':disabled': {
      backgroundColor: 'transparent',
    },
  },
};

export const getIconSize = (onlyIcon?: boolean, size = 'medium'): string => {
  if (!onlyIcon) return 'default';

  const sizeMap = {
    large: 'large',
    medium: 'default',
    small: 'default',
    tiny: 'mini',
  };

  return sizeMap[size];
};

export const buttonKinds = (props: ButtonProps) => {
  const theme = props.theme || 'primary';
  return buttonThemes[theme] || buttonThemes.primary;
};
