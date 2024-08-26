import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Refund'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M230.328 702.464h269.653v-66.901h-190.464v-126.293h162.474v-66.901h-162.474v-186.368h-79.189v446.464zM550.852 320.171h96.939v285.355h-79.872v49.152c21.845 4.096 40.503 8.875 55.979 14.336 15.927 5.917 30.72 12.971 44.373 21.163h58.709v-370.005h85.333v-64.171h-261.461v64.171z"
        />
      </SvgIcon>
    );
  })
);

export const Refund = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Refund'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M230.328 702.464h269.653v-66.901h-190.464v-126.293h162.474v-66.901h-162.474v-186.368h-79.189v446.464zM550.852 320.171h96.939v285.355h-79.872v49.152c21.845 4.096 40.503 8.875 55.979 14.336 15.927 5.917 30.72 12.971 44.373 21.163h58.709v-370.005h85.333v-64.171h-261.461v64.171z"
        />
      </SvgIcon>
    );
  })
);
