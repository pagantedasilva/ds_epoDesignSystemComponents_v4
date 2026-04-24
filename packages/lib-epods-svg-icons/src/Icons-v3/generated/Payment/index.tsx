/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Payment = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PaymentIcon" ref={ref} {...props}>
        <path d="M427.09 340.90V384H84.90V340.90zM427.09 128V256H84.90V128zM427.09 427.09C450.98 427.09 468.90 407.89 468.90 384V128C468.90 103.89 450.98 84.90 427.09 84.90H84.90C61.01 84.90 43.09 104.10 43.09 128V384C43.09 407.89 61.01 427.09 84.90 427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

Payment.displayName = 'Payment';

export { Payment };
export type { IconComponentProps } from '../types';
