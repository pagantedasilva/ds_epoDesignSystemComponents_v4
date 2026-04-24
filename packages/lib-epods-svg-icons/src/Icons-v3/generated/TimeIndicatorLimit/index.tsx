/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TimeIndicatorLimit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimeIndicatorLimitIcon" ref={ref} {...props}>
        <path d="M364.8 169.6H469.33V122.66H305.06V372.26H364.8zM256 397.86C241.06 402.13 226.13 404.26 209.06 404.26C117.33 404.26 42.66 338.13 42.66 254.93C42.66 214.4 59.73 178.13 91.73 150.4C106.66 135.46 125.86 124.8 145.06 118.4C164.26 109.86 187.73 107.73 209.06 107.73C226.13 107.73 241.06 109.86 256 114.13V146.13A140.8 140.8 0 0 0 115.2 171.73A113.06 113.06 0 0 0 76.8 257.06C76.8 289.06 91.73 318.93 115.2 342.4A162.13 162.13 0 0 0 256 368zM192 242.13V329.6H217.6V229.33L125.86 186.66L108.8 203.73zM192 242.13" />
      </SvgIcon>
    );
  })
);

TimeIndicatorLimit.displayName = 'TimeIndicatorLimit';

export { TimeIndicatorLimit };
export type { IconComponentProps } from '../types';
