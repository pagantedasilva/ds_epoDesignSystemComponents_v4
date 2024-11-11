import { StyleObject } from '../../Themes';

export const linkStyle = {
  position: 'relative',
  textDecoration: 'none',
  color: 'var(--epods--color-text-button-tertiary)',
  ':focus': {
    borderRadius: '4px',
  },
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
    color: 'var(--epods--color-text-primary-action)',
  },
} as StyleObject;
