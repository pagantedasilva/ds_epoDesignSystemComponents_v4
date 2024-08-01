import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeveloperBoard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 554h170v-256h-170v256zM256 726h214v-214h-214v214zM512 726h170v-128h-170v128zM256 470h214v-172h-214v172zM768 214v596h-598v-596h598zM938 640h-84v-86h84v-84h-84v-86h84v-86h-84v-84c0-46-40-86-86-86h-598c-46 0-84 40-84 86v596c0 46 38 86 84 86h598c46 0 86-40 86-86v-84h84v-86z"
        />
      </SvgIcon>
    );
  })
);

export const DeveloperBoard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeveloperBoard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 554h170v-256h-170v256zM256 726h214v-214h-214v214zM512 726h170v-128h-170v128zM256 470h214v-172h-214v172zM768 214v596h-598v-596h598zM938 640h-84v-86h84v-84h-84v-86h84v-86h-84v-84c0-46-40-86-86-86h-598c-46 0-84 40-84 86v596c0 46 38 86 84 86h598c46 0 86-40 86-86v-84h84v-86z"
        />
      </SvgIcon>
    );
  })
);
