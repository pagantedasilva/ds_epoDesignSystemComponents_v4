/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Texture = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextureIcon" ref={ref} {...props}>
        <path d="M197.97 64L448 314.02V253.01L258.98 64zM448 107.09C448 84.05 427.94 64 404.90 64H363.09L448 148.90zM107.09 448H148.90L64 363.09V404.90C64 427.94 84.05 448 107.09 448M253.01 448H314.02L64 197.97V258.98zM416 445.86A42.66 42.66 0 0 0 446.93 416L96 66.13A42.66 42.66 0 0 0 66.13 96zM416 445.86" />
      </SvgIcon>
    );
  })
);

Texture.displayName = 'Texture';

export { Texture };
export type { IconComponentProps } from '../types';
