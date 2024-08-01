import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Terminal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 853.333h-682.667c-47.36 0-85.333-38.4-85.333-85.333v-512c0-46.933 37.973-85.333 85.333-85.333h682.667c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-37.973 85.333-85.333 85.333zM853.333 256h-682.667v426.667h682.667v-426.667zM768 298.667h-256v85.333h256v-85.333zM320 298.667l-60.16 60.16 110.080 110.507-110.507 110.507 60.587 60.16 170.667-170.667-170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const Terminal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Terminal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 853.333h-682.667c-47.36 0-85.333-38.4-85.333-85.333v-512c0-46.933 37.973-85.333 85.333-85.333h682.667c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-37.973 85.333-85.333 85.333zM853.333 256h-682.667v426.667h682.667v-426.667zM768 298.667h-256v85.333h256v-85.333zM320 298.667l-60.16 60.16 110.080 110.507-110.507 110.507 60.587 60.16 170.667-170.667-170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);
