import { StyleObject } from 'src/Themes';
import { focusRing, focusRingInset } from '../../Themes/base/focusRing';

export const linkStyle = (size: string) => {

  return {
    height: '24px',
    lineHeight: size === 'normal' ? '14px' : '16px',
    ':focus': focusRing, // Not working!
    borderRadius: '10px',
  };
};

export const parentStyle = (size: string, variant: string) => {
  let topMove;
  switch (variant) {
    case 'External':
      topMove = size === 'normal' ? '3px' : '2px';
      break;
    case 'Inline':
      topMove = size === 'normal' ? '0.5px' : '0px';
      break;
    case 'Standalone':
      topMove = size === 'normal' ? '4px' : '3px';
      break;
    default:
  }

  return {
    position: 'relative',
    top: topMove,
    display: variant === 'Standalone' || variant === 'List' ? 'flex' : 'inline-flex',
    alignItems: 'end',
  } as StyleObject

};
