import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImageAspectRatio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v512h-684v-512h684zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM512 598v-86h-86v86h86zM342 598v-86h-86v86h86zM682 426v-84h-84v84h84zM682 598v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);

export const ImageAspectRatio = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImageAspectRatio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v512h-684v-512h684zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM512 598v-86h-86v86h86zM342 598v-86h-86v86h86zM682 426v-84h-84v84h84zM682 598v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);
