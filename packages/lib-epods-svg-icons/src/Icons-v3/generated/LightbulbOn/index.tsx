/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LightbulbOn = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LightbulbOnIcon" ref={ref} {...props}>
        <path d="M256 384A128 128 0 0 0 320 145.06V106.66A21.33 21.33 0 0 0 298.66 85.33H213.33A21.33 21.33 0 0 0 192 106.66V145.06A128.21 128.21 0 0 0 256 384M298.66 64V42.66A21.33 21.33 0 0 0 277.33 21.33H234.66A21.33 21.33 0 0 0 213.33 42.66V64zM426.66 277.33H490.66V234.66H426.66zM21.33 277.33H85.33V234.66H21.33zM277.33 490.66V426.66H234.66V490.66zM104.96 437.33L150.4 391.68L120.10 361.6L74.66 406.82zM361.6 391.89L406.82 437.33L437.33 406.82L391.89 361.6zM361.6 391.89" />
      </SvgIcon>
    );
  })
);

LightbulbOn.displayName = 'LightbulbOn';

export { LightbulbOn };
export type { IconComponentProps } from '../types';
