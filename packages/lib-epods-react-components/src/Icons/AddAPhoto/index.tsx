import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddAPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M418 426c0 76 60 138 136 138s138-62 138-138-62-136-138-136-136 60-136 136zM554 214c118 0 214 94 214 212s-96 214-214 214-212-96-212-214 94-212 212-212zM256 598v128h128v128h298l78-86h136c46 0 86-40 86-86v-512c0-46-40-84-86-84h-682c-46 0-86 38-86 84v428h128zM128 854v128h86v-128h128v-86h-128v-128h-86v128h-128v86h128z"
        />
      </SvgIcon>
    );
  })
);

export const AddAPhoto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddAPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M418 426c0 76 60 138 136 138s138-62 138-138-62-136-138-136-136 60-136 136zM554 214c118 0 214 94 214 212s-96 214-214 214-212-96-212-214 94-212 212-212zM256 598v128h128v128h298l78-86h136c46 0 86-40 86-86v-512c0-46-40-84-86-84h-682c-46 0-86 38-86 84v428h128zM128 854v128h86v-128h128v-86h-128v-128h-86v128h-128v86h128z"
        />
      </SvgIcon>
    );
  })
);
