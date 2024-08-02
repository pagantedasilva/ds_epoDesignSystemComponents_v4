import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkSetup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426zM342 426c46 0 84 40 84 86s-38 86-84 86-86-40-86-86 40-86 86-86zM504 490l46-38c4-4 8-8 4-12l-42-74c-4-4-8-4-12-4l-56 22c-12-8-26-18-38-22l-10-54c-4-4-8-10-12-10h-86c-4 0-12 6-8 10l-8 54c-12 4-26 14-38 22l-60-18c-4-4-10 2-14 6l-42 72c0 4 0 8 4 16l48 34v44l-48 34c-4 4-8 8-4 12l42 74c4 4 10 4 14 4l54-22c12 8 28 18 40 22l8 54c4 4 8 10 12 10h86c8 0 12-6 12-10l10-54c12-4 26-14 38-22l56 18c4 4 8-2 12-6l42-72c0-4 0-8-4-12l-46-34v-44z"
        />
      </SvgIcon>
    );
  })
);

export const PhonelinkSetup = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkSetup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426zM342 426c46 0 84 40 84 86s-38 86-84 86-86-40-86-86 40-86 86-86zM504 490l46-38c4-4 8-8 4-12l-42-74c-4-4-8-4-12-4l-56 22c-12-8-26-18-38-22l-10-54c-4-4-8-10-12-10h-86c-4 0-12 6-8 10l-8 54c-12 4-26 14-38 22l-60-18c-4-4-10 2-14 6l-42 72c0 4 0 8 4 16l48 34v44l-48 34c-4 4-8 8-4 12l42 74c4 4 10 4 14 4l54-22c12 8 28 18 40 22l8 54c4 4 8 10 12 10h86c8 0 12-6 12-10l10-54c12-4 26-14 38-22l56 18c4 4 8-2 12-6l42-72c0-4 0-8-4-12l-46-34v-44z"
        />
      </SvgIcon>
    );
  })
);
