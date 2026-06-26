/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HelpOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HelpOutlineIcon" ref={ref} {...props}>
        <path d="M256 384C302.93 384 340.90 346.02 340.90 299.09C340.90 245.97 276.90 240 276.90 192H235.09C235.09 260.90 299.09 256 299.09 299.09A43.09 43.09 0 0 1 213.12 299.09H170.88A85.33 85.33 0 0 0 256 384M256 84.90C349.86 84.90 427.09 161.92 427.09 256S349.86 427.09 256 427.09S84.90 349.86 84.90 256S162.13 84.90 256 84.90M256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M235.09 128V171.09H276.90V128zM235.09 128" />
      </SvgIcon>
    );
  })
);

HelpOutline.displayName = 'HelpOutline';

export { HelpOutline };
export type { IconComponentProps } from '../types';
