/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Radio = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RadioIcon" ref={ref} {...props}>
        <path d="M427.09 256V340.90H84.90V256H340.90V299.09H384V256zM148.90 84.90C183.89 84.90 212.90 113.92 212.90 148.90S183.89 212.90 148.90 212.90S84.90 183.89 84.90 148.90S113.92 84.90 148.90 84.90M68.90 381.01L339.2 491.09L353.28 454.82L177.06 384H427.09C450.98 384 468.90 364.8 468.90 340.90V84.90C468.90 62.08 450.98 43.09 427.09 43.09H84.90A41.38 41.38 0 0 0 43.09 84.90V340.90C43.09 359.04 52.90 375.04 68.90 381.01M68.90 381.01" />
      </SvgIcon>
    );
  })
);

Radio.displayName = 'Radio';

export { Radio };
export type { IconComponentProps } from '../types';
