import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarCursor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M925.867 116.907l-60.16-60.16-137.813 135.253-45.227-105.387-85.333 297.387 298.667-85.333-107.947-43.947 137.813-137.813zM810.667 640.001h-597.333v-469.333h358.827l23.893-85.333h-382.72c-47.36 0-85.333 38.4-85.333 85.333v597.333c0 46.933 37.973 85.333 85.333 85.333h42.667v85.333h85.333v-85.333h341.333v85.333h85.333v-85.333h42.667c46.933 0 85.333-38.4 85.333-85.333v-381.867l-85.333 25.6v228.267zM512 554.667v-213.333h-213.333v213.333h213.333z"
        />
      </SvgIcon>
    );
  })
);

export const CalendarCursor = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarCursor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M925.867 116.907l-60.16-60.16-137.813 135.253-45.227-105.387-85.333 297.387 298.667-85.333-107.947-43.947 137.813-137.813zM810.667 640.001h-597.333v-469.333h358.827l23.893-85.333h-382.72c-47.36 0-85.333 38.4-85.333 85.333v597.333c0 46.933 37.973 85.333 85.333 85.333h42.667v85.333h85.333v-85.333h341.333v85.333h85.333v-85.333h42.667c46.933 0 85.333-38.4 85.333-85.333v-381.867l-85.333 25.6v228.267zM512 554.667v-213.333h-213.333v213.333h213.333z"
        />
      </SvgIcon>
    );
  })
);
