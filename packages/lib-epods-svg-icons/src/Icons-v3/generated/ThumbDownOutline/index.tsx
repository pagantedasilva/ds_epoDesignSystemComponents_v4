/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ThumbDownOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ThumbDownOutlineIcon" ref={ref} {...props}>
        <path d="M405.33 192V448H490.66V192zM320 448A42.66 42.66 0 0 0 362.66 405.33V192C362.66 180.26 357.97 169.6 350.08 161.92L209.70 21.33L187.09 43.94A32 32 0 0 0 177.70 66.56L178.34 73.17L198.4 170.66H64A42.66 42.66 0 0 0 21.33 213.33V256Q21.33 264.32 24.32 271.57L88.74 421.97A42.66 42.66 0 0 0 128 448zM320 405.33H127.36L64 256V213.33H251.30L227.2 99.84L320 192.64zM320 405.33" />
      </SvgIcon>
    );
  })
);

ThumbDownOutline.displayName = 'ThumbDownOutline';

export { ThumbDownOutline };
export type { IconComponentProps } from '../types';
