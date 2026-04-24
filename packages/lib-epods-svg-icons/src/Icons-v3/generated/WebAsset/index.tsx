/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WebAsset = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WebAssetIcon" ref={ref} {...props}>
        <path d="M404.90 128V340.90H107.09V128zM404.90 427.09C429.01 427.09 448 407.04 448 384V128C448 104.96 427.94 84.90 404.90 84.90H107.09A43.30 43.30 0 0 0 64 128V384C64 407.04 83.2 427.09 107.09 427.09zM404.90 427.09" />
      </SvgIcon>
    );
  })
);

WebAsset.displayName = 'WebAsset';

export { WebAsset };
export type { IconComponentProps } from '../types';
