import { StyleObject } from 'src/Themes';

export const linkStyle = (size, variant) => {
  let topMove;
  switch (variant) {
    case 'External':
      topMove = size === 'normal' ? '2px' : '2px';
      break;
    case 'Inline':
      topMove = size === 'normal' ? '0px' : '0px';
      break;
    case 'Standalone':
      topMove = size === 'normal' ? '0px' : '0px';
      break;
    default:
  }

  return {
    position: 'relative',
    top: topMove,
    textDecoration: 'none',
    color: 'black',
    ':hover': {
      borderBottomColor: 'red',
      textDecoration: 'none',
    },
    ':hover::after': {
      borderBottomColor: 'none',
      content: '""',
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: variant !== 'List' ? '4px' : size == 'normal' ? '9px' : '5px',
      height: '1px',
      backgroundColor: 'var(--epods--color-corporate-primary-blue-36)',
      opacity: '1',
    },
    '::after': {
      borderBottomColor: 'none',
      content: '""',
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: variant !== 'List' ? '4px' : size == 'normal' ? '9px' : '5px',
      height: '1px',
      backgroundColor: 'var(--epods--color-corporate-primary-blue-36)',
      opacity: '0',
    },
    ':active': {
      borderBottomColor: 'none',
      textDecoration: 'none',
    },
    ':visited': {
      borderBottomColor: 'none',
      textDecoration: 'none',
    },
  };
};

export const parentStyle = (variant: string) => {
  return {
    borderBottomColor: 'red',
    textDecoration: 'none !important',
    display: variant === 'Standalone' || variant === 'List' ? 'flex' : 'inline-flex',
    // alignItems: 'baseline',
  } as StyleObject;
};
