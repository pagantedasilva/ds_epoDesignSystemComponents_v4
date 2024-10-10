import { StyleObject } from 'src/Themes';

export const linkStyle = (size, variant) => {
  return {
    position: 'relative',
    textDecoration: 'none',
    color: 'var(--epods--color-text-button-tertiary)',
    ':hover': {
      borderBottomColor: 'red',
      borderBottomWidth: '0px',
      textDecoration: 'none',
    },
    '::after': {
      content: '""',
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: variant !== 'List' ? '4px' : size == 'normal' ? '9px' : '5px',
      height: '0',
      backgroundColor: 'var(--epods--color-bg-primary-active)',
      opacity: '1',
    },
    ':hover::after': {
      height: 'var(--epods--link-after-height)',
    },
    ':active': {
      borderBottomColor: 'none',
      textDecoration: 'none',
    },
    ':visited': {
      borderBottomColor: 'none',
      textDecoration: 'none',
    },
  } as StyleObject;
};

export const parentStyle = (variant: string) => {
  return {
    textDecoration: 'none !important',
    display: variant === 'Inline' ? 'inline-flex' : 'flex',
  } as StyleObject;
};
