/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewModule = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewModuleIcon" ref={ref} {...props}>
        <path d="M340.90 404.90H448V276.90H340.90zM212.90 276.90V404.90H320V276.90zM340.90 128V256H448V128zM212.90 128V256H320V128zM84.90 128V256H192V128zM84.90 276.90V404.90H192V276.90zM84.90 276.90" />
      </SvgIcon>
    );
  })
);

ViewModule.displayName = 'ViewModule';

export { ViewModule };
export type { IconComponentProps } from '../types';
