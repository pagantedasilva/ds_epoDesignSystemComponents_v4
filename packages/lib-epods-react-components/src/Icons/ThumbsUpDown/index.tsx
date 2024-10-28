import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbsUpDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M960 598c36 0 64-28 64-64v-278c0-18-6-34-18-46l-212-210-34 34c-8 8-14 20-14 34 9.903 48.764 20.016 97.317 30 146h-222c-24 0-42 18-42 42v54c0 8 2 14 4 22l98 226c10 22 32 40 58 40h288zM512 768v-54c0-8-2-14-4-22l-98-226c-10-22-32-40-58-40h-288c-36 0-64 28-64 64v278c0 18 6 34 18 46l212 210 34-34c8-8 14-20 14-34-9.903-48.764-20.016-97.317-30-146h222c24 0 42-18 42-42z"
        />
      </SvgIcon>
    );
  })
);

export const ThumbsUpDown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbsUpDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M960 598c36 0 64-28 64-64v-278c0-18-6-34-18-46l-212-210-34 34c-8 8-14 20-14 34 9.903 48.764 20.016 97.317 30 146h-222c-24 0-42 18-42 42v54c0 8 2 14 4 22l98 226c10 22 32 40 58 40h288zM512 768v-54c0-8-2-14-4-22l-98-226c-10-22-32-40-58-40h-288c-36 0-64 28-64 64v278c0 18 6 34 18 46l212 210 34-34c8-8 14-20 14-34-9.903-48.764-20.016-97.317-30-146h222c24 0 42-18 42-42z"
        />
      </SvgIcon>
    );
  })
);
