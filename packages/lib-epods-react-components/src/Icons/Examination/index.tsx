import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Examination'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M356.864 763.136h302.591v-75.264h-213.504v-128.256h180.48v-75.264h-180.48v-148.224h221.184v-75.264h-310.271v502.272z"
        />
      </SvgIcon>
    );
  })
);

export const Examination = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Examination'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M356.864 763.136h302.591v-75.264h-213.504v-128.256h180.48v-75.264h-180.48v-148.224h221.184v-75.264h-310.271v502.272z"
        />
      </SvgIcon>
    );
  })
);
