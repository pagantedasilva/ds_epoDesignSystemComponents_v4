/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Terrain = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TerrainIcon" ref={ref} {...props}>
        <path d="M299.09 384L491.09 128H20.90L148.90 299.09L244.90 171.09L279.04 196.05L219.09 277.12zM299.09 384" />
      </SvgIcon>
    );
  })
);

Terrain.displayName = 'Terrain';

export { Terrain };
export type { IconComponentProps } from '../types';
