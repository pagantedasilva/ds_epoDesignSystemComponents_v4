import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Weekend'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 810c46 0 86-38 86-84v-92c-50-18-86-64-86-120v-88h-512v88c0 56-36 102-86 120v92c0 46 40 84 86 84h512zM896 598c46 0 86-40 86-86v-214c0-46-40-84-86-84h-768c-46 0-86 38-86 84v214c0 46 40 86 86 86s86-40 86-86v-128h596v128c0 46 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);

export const Weekend = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Weekend'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 810c46 0 86-38 86-84v-92c-50-18-86-64-86-120v-88h-512v88c0 56-36 102-86 120v92c0 46 40 84 86 84h512zM896 598c46 0 86-40 86-86v-214c0-46-40-84-86-84h-768c-46 0-86 38-86 84v214c0 46 40 86 86 86s86-40 86-86v-128h596v128c0 46 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);
