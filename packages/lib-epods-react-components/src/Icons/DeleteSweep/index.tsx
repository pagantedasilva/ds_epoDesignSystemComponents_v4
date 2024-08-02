import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteSweep'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 810v-84h-512v84h128l42 44h170l44-44h128zM128 256v426h426v-426c0-46-38-86-84-86h-256c-46 0-86 40-86 86zM640 512h256v-86h-256v86zM640 682h298v-84h-298v84zM640 342h170v-86h-170v86z"
        />
      </SvgIcon>
    );
  })
);

export const DeleteSweep = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteSweep'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 810v-84h-512v84h128l42 44h170l44-44h128zM128 256v426h426v-426c0-46-38-86-84-86h-256c-46 0-86 40-86 86zM640 512h256v-86h-256v86zM640 682h298v-84h-298v84zM640 342h170v-86h-170v86z"
        />
      </SvgIcon>
    );
  })
);
