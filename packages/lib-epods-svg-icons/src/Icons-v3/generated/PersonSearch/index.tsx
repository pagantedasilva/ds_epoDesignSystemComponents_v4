/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonSearch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonSearchIcon" ref={ref} {...props}>
        <path d="M330.66 256A95.57 95.57 0 0 0 411.73 108.80L477.86 42.66L448.00 12.80L381.44 78.50A95.78 95.78 0 0 0 234.66 160C234.66 213.33 277.33 256 330.66 256M330.66 213.33A53.33 53.33 0 1 1 330.66 106.66A53.33 53.33 0 0 1 330.66 213.33M213.33 426.66A85.33 85.33 0 0 0 281.17 289.49A128 128 0 0 1 232.74 258.13L213.33 256A85.33 85.33 0 1 0 213.33 426.66M42.66 85.33V128C42.66 173.22 113.06 210.34 202.66 213.33A140.8 140.8 0 0 1 213.33 85.33zM42.66 85.33" />
      </SvgIcon>
    );
  })
);

PersonSearch.displayName = 'PersonSearch';

export { PersonSearch };
export type { IconComponentProps } from '../types';
