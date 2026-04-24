/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Publish = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PublishIcon" ref={ref} {...props}>
        <path d="M107.09 212.90L256 363.09L404.90 212.90H320V84.90H192V212.90zM107.09 427.09H404.90V384H107.09zM107.09 427.09" />
      </SvgIcon>
    );
  })
);

Publish.displayName = 'Publish';

export { Publish };
export type { IconComponentProps } from '../types';
