import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gamepad'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 640h234v-256h-234l-128 128zM384 320l128 128 128-128v-234h-256v234zM320 640l128-128-128-128h-234v256h234zM640 704l-128-128-128 128v234h256v-234z"
        />
      </SvgIcon>
    );
  })
);

export const Gamepad = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gamepad'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 640h234v-256h-234l-128 128zM384 320l128 128 128-128v-234h-256v234zM320 640l128-128-128-128h-234v256h234zM640 704l-128-128-128 128v234h256v-234z"
        />
      </SvgIcon>
    );
  })
);
