/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Title = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TitleIcon" ref={ref} {...props}>
        <path d="M107.09 416H404.90V352H288V96H224V352H107.09zM107.09 416" />
      </SvgIcon>
    );
  })
);

Title.displayName = 'Title';

export { Title };
export type { IconComponentProps } from '../types';
