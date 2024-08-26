import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DossierHistory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 640v-213.333l181.333-107.52 32.853 55.040-150.187 89.173v176.64h-64zM854.020 273.067v425.985h-684.032v-425.985h684.032zM854.020 785.068c23.211 0 43.008-8.533 59.392-25.6s24.576-37.205 24.576-60.416v-425.985c0-23.211-8.192-43.349-24.576-60.416s-36.181-25.6-59.392-25.6h-684.032c-23.211 0-43.008 8.533-59.392 25.6s-24.576 37.205-24.576 60.416v512.001c0 23.211 8.192 43.349 24.576 60.416s36.181 25.6 59.392 25.6h256l86.016-86.016h342.016z"
        />
      </SvgIcon>
    );
  })
);

export const DossierHistory = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DossierHistory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 640v-213.333l181.333-107.52 32.853 55.040-150.187 89.173v176.64h-64zM854.020 273.067v425.985h-684.032v-425.985h684.032zM854.020 785.068c23.211 0 43.008-8.533 59.392-25.6s24.576-37.205 24.576-60.416v-425.985c0-23.211-8.192-43.349-24.576-60.416s-36.181-25.6-59.392-25.6h-684.032c-23.211 0-43.008 8.533-59.392 25.6s-24.576 37.205-24.576 60.416v512.001c0 23.211 8.192 43.349 24.576 60.416s36.181 25.6 59.392 25.6h256l86.016-86.016h342.016z"
        />
      </SvgIcon>
    );
  })
);
