import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountDetails'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 640c0-70.827-57.173-128-128-128s-128 57.173-128 128c0 70.827 57.173 128 128 128s128-57.173 128-128zM597.333 170.667h-512v85.333c0 94.293 114.773 170.667 256 170.667s256-76.373 256-170.667zM938.667 512v-85.333h-384v85.333zM938.667 682.667v-85.333h-384v85.333zM938.667 853.333v-85.333h-384v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const AccountDetails = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountDetails'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 640c0-70.827-57.173-128-128-128s-128 57.173-128 128c0 70.827 57.173 128 128 128s128-57.173 128-128zM597.333 170.667h-512v85.333c0 94.293 114.773 170.667 256 170.667s256-76.373 256-170.667zM938.667 512v-85.333h-384v85.333zM938.667 682.667v-85.333h-384v85.333zM938.667 853.333v-85.333h-384v85.333z"
        />
      </SvgIcon>
    );
  })
);
