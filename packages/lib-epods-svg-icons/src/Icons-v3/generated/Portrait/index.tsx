/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Portrait = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PortraitIcon" ref={ref} {...props}>
        <path d="M404.90 107.09V404.90H107.09V107.09zM404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.94 43.94 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448zM352 164.90V148.90H160V164.90C160 196.90 224 212.90 256 212.90S352 196.90 352 164.90M256 251.09A49.06 49.06 0 0 0 208 299.09A49.06 49.06 0 0 0 256 347.09A49.06 49.06 0 0 0 304 299.09A49.06 49.06 0 0 0 256 251.09M256 251.09" />
      </SvgIcon>
    );
  })
);

Portrait.displayName = 'Portrait';

export { Portrait };
export type { IconComponentProps } from '../types';
