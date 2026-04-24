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
        <path d="M491.09 277.44L490.02 275.30H491.09V234.34Q491.09 225.6 488.10 218.34L423.04 68.37C417.06 53.44 401.92 42.34 384 42.34H192A43.94 43.94 0 0 0 148.90 85.44V298.34C148.90 310.29 154.02 320.32 161.92 328.21L302.08 469.65L324.90 446.61Q334.08 437.86 334.08 424.64V417.6L312.96 319.46H448C471.04 319.46 491.09 300.48 491.09 277.65M20.90 42.34V298.34H107.09V42.34zM20.90 42.34" />
      </SvgIcon>
    );
  })
);

ThumbUp.displayName = 'ThumbUp';

export { ThumbUp };
export type { IconComponentProps } from '../types';
