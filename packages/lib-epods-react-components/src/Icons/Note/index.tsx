import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Note'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 790v-236h234zM938 598v-342c0-46-38-84-84-84l-684-2c-46 0-84 40-84 86v512c0 46 38 86 84 86h512z"
        />
      </SvgIcon>
    );
  })
);

export const Note = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Note'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 790v-236h234zM938 598v-342c0-46-38-84-84-84l-684-2c-46 0-84 40-84 86v512c0 46 38 86 84 86h512z"
        />
      </SvgIcon>
    );
  })
);
