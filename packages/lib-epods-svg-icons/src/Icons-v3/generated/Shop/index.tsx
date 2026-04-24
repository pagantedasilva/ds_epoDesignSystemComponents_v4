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
        <path d="M192 117.54L352 224.64L192 309.54zM212.90 416.64V373.54H299.09V416.64zM340.90 373.54H468.90V96.64C468.90 72.53 450.98 53.54 427.09 53.54H84.90C61.01 53.54 43.09 72.74 43.09 96.64V373.54H171.09V416.64C171.09 440.53 189.01 458.45 212.90 458.45H299.09C322.98 458.45 340.90 440.53 340.90 416.64zM340.90 373.54" />
      </SvgIcon>
    );
  })
);

Shop.displayName = 'Shop';

export { Shop };
export type { IconComponentProps } from '../types';
