import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MultilineChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 728l-130-146c46-74 78-164 88-262h-86c-8 70-30 136-62 194l-172-194-170 172-256-256-64 64 320 320 170-172 122 140c-72 84-172 138-288 138-100 0-192-40-264-104l-60 60c88 78 200 128 324 128 138 0 258-60 346-158l122 136z"
        />
      </SvgIcon>
    );
  })
);

export const MultilineChart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MultilineChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 728l-130-146c46-74 78-164 88-262h-86c-8 70-30 136-62 194l-172-194-170 172-256-256-64 64 320 320 170-172 122 140c-72 84-172 138-288 138-100 0-192-40-264-104l-60 60c88 78 200 128 324 128 138 0 258-60 346-158l122 136z"
        />
      </SvgIcon>
    );
  })
);
