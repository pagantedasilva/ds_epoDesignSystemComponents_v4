import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AssistantPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M614 768h240v-426h-300l-16 84h-240v-298h-84v726h384z"
        />
      </SvgIcon>
    );
  })
);

export const AssistantPhoto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AssistantPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M614 768h240v-426h-300l-16 84h-240v-298h-84v726h384z"
        />
      </SvgIcon>
    );
  })
);
