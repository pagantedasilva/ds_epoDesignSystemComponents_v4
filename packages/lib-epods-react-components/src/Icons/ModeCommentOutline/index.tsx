import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ModeCommentOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 341.999v512.001h683.999v-598l-85.999 85.999h-598zM170 938c-22.667 0-42.333-8.334-59-25-16.666-16-25-35.667-25-59v-512.001c0-22.665 8.334-42.667 25-59.998 16-17.335 35.667-26.001 59-26.001h598l170.001-170.001v768.001c0 22.667-8 42.333-24 59-16.67 16.666-36.668 25-60.002 25h-683.999z"
        />
      </SvgIcon>
    );
  })
);

export const ModeCommentOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ModeCommentOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 341.999v512.001h683.999v-598l-85.999 85.999h-598zM170 938c-22.667 0-42.333-8.334-59-25-16.666-16-25-35.667-25-59v-512.001c0-22.665 8.334-42.667 25-59.998 16-17.335 35.667-26.001 59-26.001h598l170.001-170.001v768.001c0 22.667-8 42.333-24 59-16.67 16.666-36.668 25-60.002 25h-683.999z"
        />
      </SvgIcon>
    );
  })
);
