/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const StickyNote = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StickyNoteIcon" ref={ref} {...props}>
        <path d="M448 380.8V179.20L332.8 64H131.2A68.26 68.26 0 0 0 64 131.2V380.8A68.26 68.26 0 0 0 131.2 448H380.8A68.26 68.26 0 0 0 448 380.8M404.69 375.04Q404.26 404.05 374.82 404.26H137.17C117.97 404.26 107.09 394.24 107.09 375.04V135.04C107.09 115.84 117.97 105.81 137.17 105.81H313.81V129.28A68.26 68.26 0 0 0 381.01 196.48H404.90zM404.69 375.04" />
      </SvgIcon>
    );
  })
);

StickyNote.displayName = 'StickyNote';

export { StickyNote };
export type { IconComponentProps } from '../types';
