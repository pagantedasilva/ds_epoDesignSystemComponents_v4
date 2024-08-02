import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 448v128h-84v-128h84zM554 640c34 0 64-30 64-64v-128c0-34-30-64-64-64h-148v256h148zM278 554v86h64v-256h-64v106h-86v-106h-64v256h64v-86h86zM832 534v42h-86v-42h86zM896 534c0-26-16-48-38-60l38-90h-64l-38 86h-48v-86h-64v256h150c34 0 64-30 64-64v-42z"
        />
      </SvgIcon>
    );
  })
);

export const HdrOn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 448v128h-84v-128h84zM554 640c34 0 64-30 64-64v-128c0-34-30-64-64-64h-148v256h148zM278 554v86h64v-256h-64v106h-86v-106h-64v256h64v-86h86zM832 534v42h-86v-42h86zM896 534c0-26-16-48-38-60l38-90h-64l-38 86h-48v-86h-64v256h150c34 0 64-30 64-64v-42z"
        />
      </SvgIcon>
    );
  })
);
