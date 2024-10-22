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
    alignItems: 'center',
  } as StyleObject;
};
