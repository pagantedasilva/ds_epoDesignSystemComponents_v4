import { StyleObject } from 'src/Themes';

export const linkStyle = () => {

  return {
    position: 'relative',
    textDecoration: 'none',
    color: 'black',
    ':hover': {
      borderBottomColor: 'none',
      textDecoration: 'none',
    },
    ':hover::after': {
      borderBottomColor: 'none',
      content: '""',
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: '3px',
      height: '1px',
      backgroundColor: 'red',
      opacity: '1',
    },
    '::after': {
      borderBottomColor: 'none',
      content: '""',
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: '3px',
      height: '1px',
      backgroundColor: 'red',
      opacity: '0',
    },
    ':active': {
      textDecoration: 'none',
    },
    ':visited': {
      textDecoration: 'none',
    },
  };
};

export const parentStyle = (variant: string) => {
  
  return {
    textDecoration: 'none !important', 
    display: variant === 'Standalone' || variant === 'List' ? 'flex' : 'inline-flex',
  } as StyleObject

};
