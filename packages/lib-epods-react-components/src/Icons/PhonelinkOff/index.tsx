import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M982 682c24 0 42-18 42-42v-426c0-24-18-44-42-44h-8l-128 128h92v300h-170v-222l-86 86v178c0 24 20 42 44 42h256zM170 756v-458h458zM82 954c276.214-276.452 551.97-553.364 828-830l-54-54-100 100h-756v128h86v470c0 20 8 40 20 54l-78 78zM938 768h-562l-86 86h648v-86z"
        />
      </SvgIcon>
    );
  })
);

export const PhonelinkOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M982 682c24 0 42-18 42-42v-426c0-24-18-44-42-44h-8l-128 128h92v300h-170v-222l-86 86v178c0 24 20 42 44 42h256zM170 756v-458h458zM82 954c276.214-276.452 551.97-553.364 828-830l-54-54-100 100h-756v128h86v470c0 20 8 40 20 54l-78 78zM938 768h-562l-86 86h648v-86z"
        />
      </SvgIcon>
    );
  })
);
