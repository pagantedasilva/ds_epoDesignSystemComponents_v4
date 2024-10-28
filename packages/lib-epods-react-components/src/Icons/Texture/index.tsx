import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Texture'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M396 128l500 500v-122l-378-378h-122zM896 214c0-45.948-40.071-86-86-86h-84l170 170v-84zM214 896h84l-170-170v84c0 46 40 86 86 86zM506 896h122l-500-500v122zM832 892c30-8 54-30 62-60l-702-700c-29.35 8.386-51.612 30.641-60 60z"
        />
      </SvgIcon>
    );
  })
);

export const Texture = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Texture'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M396 128l500 500v-122l-378-378h-122zM896 214c0-45.948-40.071-86-86-86h-84l170 170v-84zM214 896h84l-170-170v84c0 46 40 86 86 86zM506 896h122l-500-500v122zM832 892c30-8 54-30 62-60l-702-700c-29.35 8.386-51.612 30.641-60 60z"
        />
      </SvgIcon>
    );
  })
);
