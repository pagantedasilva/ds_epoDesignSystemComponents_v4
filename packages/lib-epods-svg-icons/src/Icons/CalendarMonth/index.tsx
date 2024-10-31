import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const CalendarMonth = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarMonth'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M384 554.667v-85.333h-85.333v85.333h85.333zM554.667 554.667v-85.333h-85.333v85.333h85.333zM725.333 554.667v-85.333h-85.333v85.333h85.333zM810.667 853.334c47.128 0 85.333-38.205 85.333-85.333v0-597.333c0-47.128-38.205-85.333-85.333-85.333v0h-597.333c-47.36 0-85.333 38.4-85.333 85.333v597.333c0 47.128 38.205 85.333 85.333 85.333v0h42.667v85.333h85.333v-85.333h341.333v85.333h85.333v-85.333h42.667zM810.667 170.667v469.333h-597.333v-469.333h597.333zM384 384.001v-85.333h-85.333v85.333h85.333zM554.667 384.001v-85.333h-85.333v85.333h85.333zM725.333 384.001v-85.333h-85.333v85.333h85.333z" />
      </SvgIcon>
    );
  })
);
