import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Luggage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Luggage'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M725.333 768h-85.333v128c0 23.467-19.2 42.667-42.667 42.667h-170.667c-23.467 0-42.667-19.2-42.667-42.667v-128h-85.333c-46.933 0-85.333-38.4-85.333-85.333v-469.333c0-46.933 38.4-85.333 85.333-85.333 0-23.467 19.2-42.667 42.667-42.667s42.667 19.2 42.667 42.667h256c0-23.467 19.2-42.667 42.667-42.667s42.667 19.2 42.667 42.667c46.933 0 85.333 38.4 85.333 85.333v469.333c0 46.933-38.4 85.333-85.333 85.333zM405.333 256h-64v384h64v-384zM544 256h-64v384h64v-384zM576 768h-128v106.667h128v-106.667zM682.667 256h-64v384h64v-384z" />
      </SvgIcon>
    );
  })
);
