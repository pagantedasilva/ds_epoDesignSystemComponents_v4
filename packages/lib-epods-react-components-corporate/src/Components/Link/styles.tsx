import { focusRing, focusRingInset } from "../../Themes/base/focusRing";

export const linkStyle = (size: string, variant: string) => {
  const positionTop = size === 'normal' ? 'unset' : '3px';

  return {
    height: '24px',
    lineHeight: size === 'normal' ? '14px' : '16px',
    ':focus': focusRing, // Not working!
    borderRadius:'10px',
  };
};
