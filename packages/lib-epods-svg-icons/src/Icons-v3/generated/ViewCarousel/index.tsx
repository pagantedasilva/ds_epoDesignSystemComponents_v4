/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewCarousel = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewCarouselIcon" ref={ref} {...props}>
        <path d="M384 384H468.90V148.90H384zM43.09 148.90V384H128V148.90zM148.90 107.09V427.09H363.09V107.09zM148.90 107.09" />
      </SvgIcon>
    );
  })
);

ViewCarousel.displayName = 'ViewCarousel';

export { ViewCarousel };
export type { IconComponentProps } from '../types';
