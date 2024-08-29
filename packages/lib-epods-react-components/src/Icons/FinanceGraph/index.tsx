import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FinanceGraph'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 320l-128-125.44v360.107h128zM469.333 398.507l-66.987 57.173-61.013-56.32v325.973h128zM682.667 469.333l-128-128v554.667h128zM802.56 477.44l-77.227 77.227h213.333v-213.333l-76.373 76.373-307.627-305.067-148.053 128.853-161.28-156.16h-117.333l276.053 270.507 150.613-127.147z"
        />
      </SvgIcon>
    );
  })
);

export const FinanceGraph = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FinanceGraph'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 320l-128-125.44v360.107h128zM469.333 398.507l-66.987 57.173-61.013-56.32v325.973h128zM682.667 469.333l-128-128v554.667h128zM802.56 477.44l-77.227 77.227h213.333v-213.333l-76.373 76.373-307.627-305.067-148.053 128.853-161.28-156.16h-117.333l276.053 270.507 150.613-127.147z"
        />
      </SvgIcon>
    );
  })
);
