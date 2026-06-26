/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ThumbUp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ThumbUpIcon" ref={ref} {...props}>
        <path d="M491.09 299.09L490.02 296.96H491.09V256Q491.09 247.25 488.10 240L423.04 90.02C417.06 75.09 401.92 64 384 64H192A43.94 43.94 0 0 0 148.90 107.09V320C148.90 331.94 154.02 341.97 161.92 349.86L302.08 491.30L324.90 468.26Q334.08 459.52 334.08 446.29V439.25L312.96 341.12H448C471.04 341.12 491.09 322.13 491.09 299.30M20.90 64V320H107.09V64zM20.90 64" />
      </SvgIcon>
    );
  })
);

ThumbUp.displayName = 'ThumbUp';

export { ThumbUp };
export type { IconComponentProps } from '../types';
