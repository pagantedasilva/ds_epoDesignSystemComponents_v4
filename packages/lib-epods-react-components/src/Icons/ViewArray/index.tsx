import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewArray'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 256v554h384v-554h-384zM768 810h128v-554h-128v554zM170 256v554h128v-554h-128z"
        />
      </SvgIcon>
    );
  })
);

export const ViewArray = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewArray'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 256v554h384v-554h-384zM768 810h128v-554h-128v554zM170 256v554h128v-554h-128z"
        />
      </SvgIcon>
    );
  })
);
