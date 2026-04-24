/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TurnedInNot = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TurnedInNotIcon" ref={ref} {...props}>
        <path d="M363.09 128V404.90H148.90V128L256 174.93zM363.09 448C385.92 448 404.90 427.94 404.90 404.90V64L256 128L107.09 64V404.90C107.09 427.94 125.86 448 148.90 448zM363.09 448" />
      </SvgIcon>
    );
  })
);

TurnedInNot.displayName = 'TurnedInNot';

export { TurnedInNot };
export type { IconComponentProps } from '../types';
