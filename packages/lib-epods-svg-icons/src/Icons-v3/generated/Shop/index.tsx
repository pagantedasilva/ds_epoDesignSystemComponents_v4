/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Shop = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShopIcon" ref={ref} {...props}>
        <path d="M192 128L352 235.09L192 320zM212.90 427.09V384H299.09V427.09zM340.90 384H468.90V107.09C468.90 82.98 450.98 64 427.09 64H84.90C61.01 64 43.09 83.2 43.09 107.09V384H171.09V427.09C171.09 450.98 189.01 468.90 212.90 468.90H299.09C322.98 468.90 340.90 450.98 340.90 427.09zM340.90 384" />
      </SvgIcon>
    );
  })
);

Shop.displayName = 'Shop';

export { Shop };
export type { IconComponentProps } from '../types';
