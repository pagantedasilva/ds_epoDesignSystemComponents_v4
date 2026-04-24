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
        <path d="M427.09 244.90V329.81H84.90V244.90H340.90V288.00H384.00V244.90zM148.90 73.81C183.89 73.81 212.90 102.82 212.90 137.81S183.89 201.81 148.90 201.81S84.90 172.80 84.90 137.81S113.92 73.81 148.90 73.81M68.90 369.92L339.20 480.00L353.28 443.73L177.06 372.90H427.09C450.98 372.90 468.90 353.70 468.90 329.81V73.81C468.90 50.98 450.98 32.00 427.09 32.00H84.90A41.38 41.38 0 0 0 43.09 73.81V329.81C43.09 347.94 52.90 363.94 68.90 369.92M68.90 369.92" />
      </SvgIcon>
    );
  })
);

Radio.displayName = 'Radio';

export { Radio };
export type { IconComponentProps } from '../types';
