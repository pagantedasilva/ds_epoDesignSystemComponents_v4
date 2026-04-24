/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Subscriptions = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SubscriptionsIcon" ref={ref} {...props}>
        <path d="M340.90 171.09L212.90 240V100.90zM468.90 256V84.90C468.90 62.08 449.92 43.09 427.09 43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V256C43.09 279.04 62.08 299.09 84.90 299.09H427.09C449.92 299.09 468.90 279.04 468.90 256M384 468.90V427.09H128V468.90zM427.09 340.90H84.90V384H427.09zM427.09 340.90" />
      </SvgIcon>
    );
  })
);

Subscriptions.displayName = 'Subscriptions';

export { Subscriptions };
export type { IconComponentProps } from '../types';
