import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerGroup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 810v-682h426v-86h-426c-48 0-86 40-86 86v682h86zM490 490c0 58 50 108 108 108s106-50 106-108-48-106-106-106-108 48-108 106zM598 320c94 0 170 76 170 170s-76 172-170 172-172-78-172-172 78-170 172-170zM598 896c-46 0-86-38-86-86s40-84 86-84 84 36 84 84-38 86-84 86zM776 982c42 0 78-36 78-78v-614c0-42-36-76-78-76h-358c-42 0-76 34-76 76v614c0 42 34 78 76 78h358z"
        />
      </SvgIcon>
    );
  })
);

export const SpeakerGroup = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerGroup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 810v-682h426v-86h-426c-48 0-86 40-86 86v682h86zM490 490c0 58 50 108 108 108s106-50 106-108-48-106-106-106-108 48-108 106zM598 320c94 0 170 76 170 170s-76 172-170 172-172-78-172-172 78-170 172-170zM598 896c-46 0-86-38-86-86s40-84 86-84 84 36 84 84-38 86-84 86zM776 982c42 0 78-36 78-78v-614c0-42-36-76-78-76h-358c-42 0-76 34-76 76v614c0 42 34 78 76 78h358z"
        />
      </SvgIcon>
    );
  })
);
