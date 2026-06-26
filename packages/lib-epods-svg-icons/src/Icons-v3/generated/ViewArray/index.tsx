/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewArray = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewArrayIcon" ref={ref} {...props}>
        <path d="M171.09 128V404.90H363.09V128zM384 404.90H448V128H384zM84.90 128V404.90H148.90V128zM84.90 128" />
      </SvgIcon>
    );
  })
);

ViewArray.displayName = 'ViewArray';

export { ViewArray };
export type { IconComponentProps } from '../types';
