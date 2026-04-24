/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AspectRatio = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AspectRatioIcon" ref={ref} {...props}>
        <path d="M448 106.02V405.97H64V106.02zM448 448C471.04 448 491.09 427.94 491.09 404.90V107.09C491.09 84.05 471.04 64 448 64H64A43.94 43.94 0 0 0 20.90 107.09V404.90C20.90 427.94 40.96 448 64 448zM148.90 320V256H107.09V363.09H212.90V320zM404.90 256V148.90H299.09V192H363.09V256zM404.90 256" />
      </SvgIcon>
    );
  })
);

AspectRatio.displayName = 'AspectRatio';

export { AspectRatio };
export type { IconComponentProps } from '../types';
