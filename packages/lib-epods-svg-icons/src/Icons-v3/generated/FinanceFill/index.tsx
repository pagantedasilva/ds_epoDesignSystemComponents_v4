/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FinanceFill = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FinanceFillIcon" ref={ref} {...props}>
        <path d="M256 42.66A213.33 213.33 0 1 0 256 469.33A213.33 213.33 0 0 0 256 42.66M177.06 338.13V170.66H206.72V240.64H267.52V265.6H206.93V312.96H278.4V338.13zM305.28 338.13V170.66H335.14V338.13zM305.28 338.13" />
      </SvgIcon>
    );
  })
);

FinanceFill.displayName = 'FinanceFill';

export { FinanceFill };
export type { IconComponentProps } from '../types';
