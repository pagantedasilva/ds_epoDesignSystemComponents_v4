import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tonality'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M842 426c4 14 6 30 8 44h-296v-44h288zM778 298c10 14 22 30 30 44h-254v-44h224zM554 174c44 6 86 20 124 40h-124v-40zM554 598v-44h296c-2 14-4 30-8 44h-288zM554 726v-44h254c-8 14-20 30-30 44h-224zM554 850v-40h124c-38 20-80 34-124 40zM470 174v676c-168-20-300-164-300-338s132-318 300-338zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const Tonality = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tonality'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M842 426c4 14 6 30 8 44h-296v-44h288zM778 298c10 14 22 30 30 44h-254v-44h224zM554 174c44 6 86 20 124 40h-124v-40zM554 598v-44h296c-2 14-4 30-8 44h-288zM554 726v-44h254c-8 14-20 30-30 44h-224zM554 850v-40h124c-38 20-80 34-124 40zM470 174v676c-168-20-300-164-300-338s132-318 300-338zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
