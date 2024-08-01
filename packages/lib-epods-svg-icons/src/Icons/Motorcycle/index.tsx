import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Motorcycle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM334 384h-120v86h120c-18 50-66 84-120 84-70 0-128-58-128-128s58-128 128-128c54 0 102 36 120 86zM830 638c110-8 194-98 194-212 0-120-94-212-214-212s-212 92-212 212c0 26 4 52 12 76l-118-118h-70c-20-98-104-170-208-170-120 0-214 92-214 212s94 214 214 214h494l-86 86h-152v84h188z"
        />
      </SvgIcon>
    );
  })
);

export const Motorcycle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Motorcycle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM334 384h-120v86h120c-18 50-66 84-120 84-70 0-128-58-128-128s58-128 128-128c54 0 102 36 120 86zM830 638c110-8 194-98 194-212 0-120-94-212-214-212s-212 92-212 212c0 26 4 52 12 76l-118-118h-70c-20-98-104-170-208-170-120 0-214 92-214 212s94 214 214 214h494l-86 86h-152v84h188z"
        />
      </SvgIcon>
    );
  })
);
