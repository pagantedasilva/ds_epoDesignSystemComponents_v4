import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DateRange'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 170v470h-596v-470h596zM810 854c46 0 86-40 86-86v-598c0-46-40-84-86-84h-596c-48 0-86 38-86 84v598c0 46 38 86 86 86h42v84h86v-84h340v84h86v-84h42zM726 554v-84h-86v84h86zM554 554v-84h-84v84h84zM384 554v-84h-86v84h86z"
        />
      </SvgIcon>
    );
  })
);

export const DateRange = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DateRange'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 170v470h-596v-470h596zM810 854c46 0 86-40 86-86v-598c0-46-40-84-86-84h-596c-48 0-86 38-86 84v598c0 46 38 86 86 86h42v84h86v-84h340v84h86v-84h42zM726 554v-84h-86v84h86zM554 554v-84h-84v84h84zM384 554v-84h-86v84h86z"
        />
      </SvgIcon>
    );
  })
);
