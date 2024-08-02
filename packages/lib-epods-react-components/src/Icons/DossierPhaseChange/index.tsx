import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DossierPhaseChange'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 255.317v425.984h-684.032v-425.984h684.032zM853.333 767.317c23.211 0 43.008-8.533 59.392-25.6s24.576-37.205 24.576-60.416v-425.984c0-23.211-8.192-43.349-24.576-60.416s-36.181-25.6-59.392-25.6h-684.032c-23.211 0-43.008 8.533-59.392 25.6s-24.576 37.205-24.576 60.416v512c0 23.211 8.192 43.349 24.576 60.416s36.181 25.6 59.392 25.6h256l86.016-86.016h342.016zM524.971 288.597l141.653 141.653h-106.667v192h-69.973v-192h-106.667l141.653-141.653z"
        />
      </SvgIcon>
    );
  })
);

export const DossierPhaseChange = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DossierPhaseChange'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 255.317v425.984h-684.032v-425.984h684.032zM853.333 767.317c23.211 0 43.008-8.533 59.392-25.6s24.576-37.205 24.576-60.416v-425.984c0-23.211-8.192-43.349-24.576-60.416s-36.181-25.6-59.392-25.6h-684.032c-23.211 0-43.008 8.533-59.392 25.6s-24.576 37.205-24.576 60.416v512c0 23.211 8.192 43.349 24.576 60.416s36.181 25.6 59.392 25.6h256l86.016-86.016h342.016zM524.971 288.597l141.653 141.653h-106.667v192h-69.973v-192h-106.667l141.653-141.653z"
        />
      </SvgIcon>
    );
  })
);
