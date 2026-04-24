/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pageview = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PageviewIcon" ref={ref} {...props}>
        <path d="M357.97 123.94L387.84 153.81L325.97 215.89A96 96 0 1 1 296.10 186.02zM427.09 426.88C449.92 426.88 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09zM244.90 320A54.18 54.18 0 0 0 299.09 267.09A55.46 55.46 0 0 0 244.90 212.90A54.18 54.18 0 0 0 192.00 267.09A53.33 53.33 0 0 0 244.90 320M244.90 320" />
      </SvgIcon>
    );
  })
);

Pageview.displayName = 'Pageview';

export { Pageview };
export type { IconComponentProps } from '../types';
