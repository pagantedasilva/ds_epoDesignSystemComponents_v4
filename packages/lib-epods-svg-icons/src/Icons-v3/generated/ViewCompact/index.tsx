/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewCompact = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewCompactIcon" ref={ref} {...props}>
        <path d="M53.54 404.90H458.45V276.90H53.54zM202.45 107.09V256H458.45V107.09zM53.54 107.09V256H181.54V107.09zM53.54 107.09" />
      </SvgIcon>
    );
  })
);

ViewCompact.displayName = 'ViewCompact';

export { ViewCompact };
export type { IconComponentProps } from '../types';
