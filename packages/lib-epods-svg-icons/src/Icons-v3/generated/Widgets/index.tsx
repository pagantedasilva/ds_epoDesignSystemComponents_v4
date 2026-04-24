/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Widgets = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WidgetsIcon" ref={ref} {...props}>
        <path d="M341.01 461.97L461.97 341.01L341.01 221.12H434.02V50.02H262.93V221.12H341.01L221.12 341.01V262.93H50.02V434.02H221.12V341.01zM50.02 50.02V221.12H221.12V50.02zM50.02 50.02" />
      </SvgIcon>
    );
  })
);

Widgets.displayName = 'Widgets';

export { Widgets };
export type { IconComponentProps } from '../types';
