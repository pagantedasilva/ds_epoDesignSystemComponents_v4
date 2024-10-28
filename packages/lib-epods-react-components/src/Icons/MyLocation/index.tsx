import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MyLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c166 0 298 132 298 298s-132 298-298 298-298-132-298-298 132-298 298-298zM894 554h88v-84h-88c-20-178-162-320-340-340v-88h-84v88c-178 20-320 162-340 340h-88v84h88c20 178 162 320 340 340v88h84v-88c178-20 320-162 340-340zM512 682c94 0 170-76 170-170s-76-170-170-170-170 76-170 170 76 170 170 170z"
        />
      </SvgIcon>
    );
  })
);

export const MyLocation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MyLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c166 0 298 132 298 298s-132 298-298 298-298-132-298-298 132-298 298-298zM894 554h88v-84h-88c-20-178-162-320-340-340v-88h-84v88c-178 20-320 162-340 340h-88v84h88c20 178 162 320 340 340v88h84v-88c178-20 320-162 340-340zM512 682c94 0 170-76 170-170s-76-170-170-170-170 76-170 170 76 170 170 170z"
        />
      </SvgIcon>
    );
  })
);
