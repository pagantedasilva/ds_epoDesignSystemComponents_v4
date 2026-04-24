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
        <path d="M384 372.90H468.90V137.81H384zM43.09 137.81V372.90H128V137.81zM148.90 96V416H363.09V96zM148.90 96" />
      </SvgIcon>
    );
  })
);

ViewCarousel.displayName = 'ViewCarousel';

export { ViewCarousel };
export type { IconComponentProps } from '../types';
