import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbIridescent'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M212 172l-60 62 76 76 60-60zM152 834l60 60 76-76-60-60zM872 232l-60-60-76 78 60 60zM554 66h-84v126h84v-126zM812 894l60-60-76-76-60 60zM470 1000h84v-126h-84v126zM214 406v256h596v-256h-596z"
        />
      </SvgIcon>
    );
  })
);

export const WbIridescent = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbIridescent'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M212 172l-60 62 76 76 60-60zM152 834l60 60 76-76-60-60zM872 232l-60-60-76 78 60 60zM554 66h-84v126h84v-126zM812 894l60-60-76-76-60 60zM470 1000h84v-126h-84v126zM214 406v256h596v-256h-596z"
        />
      </SvgIcon>
    );
  })
);
