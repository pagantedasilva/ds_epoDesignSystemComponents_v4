import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const CalendarStar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarStar'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M810.667 170.666h-597.333v469.333h597.333v-469.333zM682.667 938.666v-85.333h-341.333v85.333h-85.333v-85.333h-42.667c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-47.36 38.4-85.333 85.333-85.333h597.333c47.36 0 85.333 37.973 85.333 85.333v597.333c0 46.933-37.973 85.333-85.333 85.333h-42.667v85.333h-85.333zM464.213 469.333h-154.027l124.587-90.027-47.36-147.2 124.587 90.88 124.587-90.88-47.787 146.773 124.587 90.453h-153.6l-47.787 146.773-47.787-146.773z" />
      </SvgIcon>
    );
  })
);
