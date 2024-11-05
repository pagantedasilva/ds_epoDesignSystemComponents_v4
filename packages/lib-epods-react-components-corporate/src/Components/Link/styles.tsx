import { StyleObject } from '../../Themes';

export const linkStyle = {
  position: 'relative',
  textDecoration: 'none',
  ':focus': {
    borderRadius: '4px',
  },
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
    bottom: '0',
    height: '0',
    backgroundColor: 'var(--epods--color-text-primary-action)',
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
    color: 'var(--epods--color-text-primary-action)',
  },
} as StyleObject;
