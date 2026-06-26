/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewAgenda = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewAgendaIcon" ref={ref} {...props}>
        <path d="M427.09 448C439.04 448 448 439.04 448 427.09V299.09A21.33 21.33 0 0 0 427.09 276.90H64A21.33 21.33 0 0 0 43.09 299.09V427.09C43.09 439.04 52.05 448 64 448zM427.09 235.09A21.33 21.33 0 0 0 448 212.90V84.90C448 72.96 439.04 64 427.09 64H64A20.48 20.48 0 0 0 43.09 84.90V212.90A21.33 21.33 0 0 0 64 235.09zM427.09 235.09" />
      </SvgIcon>
    );
  })
);

ViewAgenda.displayName = 'ViewAgenda';

export { ViewAgenda };
export type { IconComponentProps } from '../types';
