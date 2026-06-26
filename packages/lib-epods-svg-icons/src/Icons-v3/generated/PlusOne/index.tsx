/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlusOne = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlusOneIcon" ref={ref} {...props}>
        <path d="M308.90 381.86L404.90 404.90V128H363.09V354.13L308.90 343.04zM212.90 340.90V256H299.09V212.90H212.90V128H171.09V212.90H84.90V256H171.09V340.90zM212.90 340.90" />
      </SvgIcon>
    );
  })
);

PlusOne.displayName = 'PlusOne';

export { PlusOne };
export type { IconComponentProps } from '../types';
