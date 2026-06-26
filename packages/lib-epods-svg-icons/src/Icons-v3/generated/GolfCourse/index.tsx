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
        <path d="M363.09 386.13L235.09 320V126.93C296.10 123.94 340.90 106.02 340.90 84.90C340.90 62.08 283.94 43.09 212.90 43.09C142.08 43.09 84.90 62.08 84.90 84.90C84.90 100.90 110.93 114.98 148.90 122.02V84.90H192V468.90zM384 96C384 113.92 398.08 128 416 128S448 113.92 448 96S433.92 64 416 64S384 78.08 384 96M384 96" />
      </SvgIcon>
    );
  })
);

GolfCourse.displayName = 'GolfCourse';

export { GolfCourse };
export type { IconComponentProps } from '../types';
