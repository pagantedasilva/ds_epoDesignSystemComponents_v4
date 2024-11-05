import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const MonitorShimmer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonitorShimmer'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M896 341.333h-768v512h768zM896 938.667h-768c-47.36 0-85.333-37.973-85.333-85.333v-512c0-47.36 38.4-85.333 85.333-85.333h298.667v-85.333h-85.333v-85.333h341.333v85.333h-85.333v85.333h298.667c47.36 0 85.333 37.973 85.333 85.333v512c0 47.36-38.4 85.333-85.333 85.333zM640 789.333l-26.453-58.453-58.88-26.88 58.88-26.88 26.453-58.453 26.88 58.453 58.453 26.88-58.453 26.88-26.88 58.453zM448 704l-46.507-102.827-102.827-46.507 102.827-46.507 46.507-102.827 46.933 102.827 102.4 46.507-102.4 46.507-46.933 102.827z" />
      </SvgIcon>
    );
  })
);
