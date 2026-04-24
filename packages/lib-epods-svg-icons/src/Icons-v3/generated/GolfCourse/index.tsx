/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const GolfCourse = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="GolfCourseIcon" ref={ref} {...props}>
        <path d="M352.64 386.13L224.64 320V126.93C285.65 123.94 330.45 106.02 330.45 84.90C330.45 62.08 273.49 43.09 202.45 43.09C131.62 43.09 74.45 62.08 74.45 84.90C74.45 100.90 100.48 114.98 138.45 122.02V84.90H181.54V468.90zM373.54 96C373.54 113.92 387.62 128 405.54 128S437.54 113.92 437.54 96S423.46 64 405.54 64S373.54 78.08 373.54 96M373.54 96" />
      </SvgIcon>
    );
  })
);

GolfCourse.displayName = 'GolfCourse';

export { GolfCourse };
export type { IconComponentProps } from '../types';
