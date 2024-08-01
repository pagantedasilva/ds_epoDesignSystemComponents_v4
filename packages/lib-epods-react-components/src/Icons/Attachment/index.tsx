import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Attachment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 490c0 130 104 236 234 236h448c94 0 170-78 170-172s-76-170-170-170h-362c-58 0-108 48-108 106s50 108 108 108h320v-86h-324c-24 0-24-42 0-42h366c46 0 86 38 86 84s-40 86-86 86h-448c-82 0-150-68-150-150s68-148 150-148h406v-86h-406c-130 0-234 104-234 234z"
        />
      </SvgIcon>
    );
  })
);

export const Attachment = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Attachment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 490c0 130 104 236 234 236h448c94 0 170-78 170-172s-76-170-170-170h-362c-58 0-108 48-108 106s50 108 108 108h320v-86h-324c-24 0-24-42 0-42h366c46 0 86 38 86 84s-40 86-86 86h-448c-82 0-150-68-150-150s68-148 150-148h406v-86h-406c-130 0-234 104-234 234z"
        />
      </SvgIcon>
    );
  })
);
