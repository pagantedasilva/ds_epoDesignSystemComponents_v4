/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LeakRemove = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LeakRemoveIcon" ref={ref} {...props}>
        <path d="M328.10 264.96C363.09 286.08 404.05 299.09 448 299.09V256A192 192 0 0 1 359.04 234.02zM424.96 167.89L390.82 202.02C407.89 209.06 427.94 212.90 448 212.90V171.09A85.33 85.33 0 0 1 424.96 168.10M299.09 448C299.09 404.05 286.08 363.09 264.96 327.89L234.02 359.04A192 192 0 0 1 256 448zM64 420.90L91.09 448L448 91.09L420.90 64L359.89 125.01C347.94 107.94 340.90 87.04 340.90 64H299.09C299.09 98.13 311.04 130.13 330.02 155.09L299.09 184.96A192 192 0 0 1 256 64H212.90C212.90 122.02 234.02 174.93 269.01 215.89L216.10 269.01A234.66 234.66 0 0 0 64 212.90V256C110.08 256 152.96 272 186.02 299.09L155.09 330.02A149.33 149.33 0 0 0 64 299.09V340.90C87.04 340.90 107.94 347.94 125.01 360.10zM212.90 448C212.90 427.94 209.06 407.89 202.02 391.04L167.89 425.17A85.33 85.33 0 0 1 171.30 448zM212.90 448" />
      </SvgIcon>
    );
  })
);

LeakRemove.displayName = 'LeakRemove';

export { LeakRemove };
export type { IconComponentProps } from '../types';
