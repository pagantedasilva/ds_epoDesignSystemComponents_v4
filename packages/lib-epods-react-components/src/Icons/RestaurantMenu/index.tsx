import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RestaurantMenu'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 532l-62-62 294-294-60-60-294 294-294-294-60 60 416 416c-30 66-8 158 60 226 82 82 198 96 260 34s48-180-34-262c-68-68-160-88-226-58zM346 454l-180 180c-66 66-66 174 0 240l300-298z"
        />
      </SvgIcon>
    );
  })
);

export const RestaurantMenu = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RestaurantMenu'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 532l-62-62 294-294-60-60-294 294-294-294-60 60 416 416c-30 66-8 158 60 226 82 82 198 96 260 34s48-180-34-262c-68-68-160-88-226-58zM346 454l-180 180c-66 66-66 174 0 240l300-298z"
        />
      </SvgIcon>
    );
  })
);
