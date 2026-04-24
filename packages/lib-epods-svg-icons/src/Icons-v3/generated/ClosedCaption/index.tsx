/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ClosedCaption = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ClosedCaptionIcon" ref={ref} {...props}>
        <path d="M384 276.90V299.09A20.48 20.48 0 0 1 363.09 320H299.09A21.33 21.33 0 0 1 276.90 299.09V212.90A21.33 21.33 0 0 1 299.09 192H363.09C375.04 192 384 200.96 384 212.90V235.09H352V224H308.90V288H352V276.90zM235.09 276.90V299.09A21.33 21.33 0 0 1 212.90 320H148.90A20.48 20.48 0 0 1 128 299.09V212.90C128 200.96 136.96 192 148.90 192H212.90A21.33 21.33 0 0 1 235.09 212.90V235.09H203.09V224H160V288H203.09V276.90zM404.90 427.09C427.94 427.09 448 407.04 448 384V128C448 104.96 427.94 84.90 404.90 84.90H107.09A43.30 43.30 0 0 0 64 128V384C64 407.04 83.2 427.09 107.09 427.09zM404.90 427.09" />
      </SvgIcon>
    );
  })
);

ClosedCaption.displayName = 'ClosedCaption';

export { ClosedCaption };
export type { IconComponentProps } from '../types';
