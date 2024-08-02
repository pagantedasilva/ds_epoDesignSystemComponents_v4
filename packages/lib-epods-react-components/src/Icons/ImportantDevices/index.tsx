import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImportantDevices'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M510 640h130l-106-76 40-124-104 78-106-78 40 124-106 76h130l42 128zM854 938c46 0 84-36 84-84v-214h-84v214h-768v-512h554v-86h-86v-86h86v-84h-342v84h86v86h-298c-48 0-86 40-86 86v512c0 48 38 84 86 84h768zM982 170v300h-214v-300h214zM982 554c24 0 42-18 42-42v-384c0-24-18-42-42-42h-214c-24 0-42 18-42 42v384c0 24 18 42 42 42h214z"
        />
      </SvgIcon>
    );
  })
);

export const ImportantDevices = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImportantDevices'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M510 640h130l-106-76 40-124-104 78-106-78 40 124-106 76h130l42 128zM854 938c46 0 84-36 84-84v-214h-84v214h-768v-512h554v-86h-86v-86h86v-84h-342v84h86v86h-298c-48 0-86 40-86 86v512c0 48 38 84 86 84h768zM982 170v300h-214v-300h214zM982 554c24 0 42-18 42-42v-384c0-24-18-42-42-42h-214c-24 0-42 18-42 42v384c0 24 18 42 42 42h214z"
        />
      </SvgIcon>
    );
  })
);
