import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventBusy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 171.334v468h-596v-468h596zM810 853.334c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h42v86h86v-86h340v86h86v-86h42zM398 255.334l-46 46 104 104-104 104 46 46 104-104 104 104 44-46-104-104 104-104-44-46-104 104z"
        />
      </SvgIcon>
    );
  })
);

export const EventBusy = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventBusy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 171.334v468h-596v-468h596zM810 853.334c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h42v86h86v-86h340v86h86v-86h42zM398 255.334l-46 46 104 104-104 104 46 46 104-104 104 104 44-46-104-104 104-104-44-46-104 104z"
        />
      </SvgIcon>
    );
  })
);
