import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ##ICON## = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'##ICON##'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="##SVG##" />,
  </SvgIcon>;
}));
