import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WarningApplication'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M531.251 938.333l-467.749-809.762h935.495l-467.746 809.762zM531.251 767.783l320-553.98h-640.002l320.002 553.98zM554.807 418.005l5.632-23.010h-61.44l5.632 23.010c4.096 16.026 8.021 33.242 11.776 51.648 4.096 18.752 8.021 36.651 11.776 53.696h2.048c4.096-16.704 8.192-34.432 12.288-53.184 4.096-18.748 8.192-36.134 12.288-52.16zM483.127 326.985h93.184l16.384-70.571h93.184l-101.376 332.39h-106.496l-101.377-332.39h90.113l16.384 70.571z"
        />
      </SvgIcon>
    );
  })
);

export const WarningApplication = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WarningApplication'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M531.251 938.333l-467.749-809.762h935.495l-467.746 809.762zM531.251 767.783l320-553.98h-640.002l320.002 553.98zM554.807 418.005l5.632-23.010h-61.44l5.632 23.010c4.096 16.026 8.021 33.242 11.776 51.648 4.096 18.752 8.021 36.651 11.776 53.696h2.048c4.096-16.704 8.192-34.432 12.288-53.184 4.096-18.748 8.192-36.134 12.288-52.16zM483.127 326.985h93.184l16.384-70.571h93.184l-101.376 332.39h-106.496l-101.377-332.39h90.113l16.384 70.571z"
        />
      </SvgIcon>
    );
  })
);
