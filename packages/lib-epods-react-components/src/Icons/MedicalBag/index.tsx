import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MedicalBag'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426.667 896l-85.333-85.333v-85.333h-128c-49.067 0-80.213-42.667-85.333-85.333l-42.667-426.667c-5.12-42.667 23.040-85.333 85.333-85.333h682.667c62.293 0 90.453 42.667 85.333 85.333l-42.667 426.667c-5.12 42.667-40.107 85.333-85.333 85.333h-128v85.333l-85.333 85.333h-170.667zM426.667 810.667h170.667v-85.333h-170.667v85.333zM469.333 597.333h85.333v-128h128v-85.333h-128v-128h-85.333v128h-128v85.333h128v128z"
        />
      </SvgIcon>
    );
  })
);

export const MedicalBag = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MedicalBag'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426.667 896l-85.333-85.333v-85.333h-128c-49.067 0-80.213-42.667-85.333-85.333l-42.667-426.667c-5.12-42.667 23.040-85.333 85.333-85.333h682.667c62.293 0 90.453 42.667 85.333 85.333l-42.667 426.667c-5.12 42.667-40.107 85.333-85.333 85.333h-128v85.333l-85.333 85.333h-170.667zM426.667 810.667h170.667v-85.333h-170.667v85.333zM469.333 597.333h85.333v-128h128v-85.333h-128v-128h-85.333v128h-128v85.333h128v128z"
        />
      </SvgIcon>
    );
  })
);
