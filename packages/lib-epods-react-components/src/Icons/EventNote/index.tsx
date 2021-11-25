import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const EventNote = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'EventNote'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M598 426v-84h-300v84h300zM810 214v468h-596v-468h596zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h42v86h86v-86h340v86h86v-86h42zM726 598v-86h-428v86h428z" />,
  </SvgIcon>;
}));
