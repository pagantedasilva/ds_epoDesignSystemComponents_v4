import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 768c-48 0-86 38-86 86s38 84 86 84 86-36 86-84-38-86-86-86zM320 768c-48 0-86 38-86 86s38 84 86 84 86-36 86-84-38-86-86-86zM768 86h-128v256h-128l108 324c12 34 46 60 82 60h4c36 0 70-26 82-60l108-324h-128v-256zM234 86v320h-64v234c0 46 40 86 86 86h128c46 0 86-40 86-86v-234h-64v-320h-172z"
        />
      </SvgIcon>
    );
  })
);

export const Wc = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 768c-48 0-86 38-86 86s38 84 86 84 86-36 86-84-38-86-86-86zM320 768c-48 0-86 38-86 86s38 84 86 84 86-36 86-84-38-86-86-86zM768 86h-128v256h-128l108 324c12 34 46 60 82 60h4c36 0 70-26 82-60l108-324h-128v-256zM234 86v320h-64v234c0 46 40 86 86 86h128c46 0 86-40 86-86v-234h-64v-320h-172z"
        />
      </SvgIcon>
    );
  })
);
