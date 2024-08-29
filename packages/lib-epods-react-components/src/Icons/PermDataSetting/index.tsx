import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermDataSetting'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 150c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM968 192l46-34c4-4 4-10 2-14l-42-74c-2-4-10-8-14-6l-52 22c-10-8-24-14-36-20l-8-58c0-6-6-8-12-8h-84c-6 0-12 2-12 8l-8 58c-14 6-24 12-36 20l-52-22c-6-2-12 2-14 6l-42 74c-2 4-2 10 2 14l46 34c0 6-2 14-2 22s2 14 2 20l-46 36c-4 4-4 10-2 14l42 74c2 4 10 6 14 4l52-22c12 8 24 16 36 22l8 56c0 6 6 8 12 8h84c6 0 12-2 12-8l8-56c14-6 24-14 36-22l52 22c6 2 12 0 14-4l42-74c2-4 2-10-2-14l-46-36c2-6 2-12 2-20s-2-16-2-22zM810 534c-176 0-320-144-320-320 0-14 2-30 4-44h-494l854 854-2-494c-14 2-28 4-42 4z"
        />
      </SvgIcon>
    );
  })
);

export const PermDataSetting = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermDataSetting'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 150c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM968 192l46-34c4-4 4-10 2-14l-42-74c-2-4-10-8-14-6l-52 22c-10-8-24-14-36-20l-8-58c0-6-6-8-12-8h-84c-6 0-12 2-12 8l-8 58c-14 6-24 12-36 20l-52-22c-6-2-12 2-14 6l-42 74c-2 4-2 10 2 14l46 34c0 6-2 14-2 22s2 14 2 20l-46 36c-4 4-4 10-2 14l42 74c2 4 10 6 14 4l52-22c12 8 24 16 36 22l8 56c0 6 6 8 12 8h84c6 0 12-2 12-8l8-56c14-6 24-14 36-22l52 22c6 2 12 0 14-4l42-74c2-4 2-10-2-14l-46-36c2-6 2-12 2-20s-2-16-2-22zM810 534c-176 0-320-144-320-320 0-14 2-30 4-44h-494l854 854-2-494c-14 2-28 4-42 4z"
        />
      </SvgIcon>
    );
  })
);
