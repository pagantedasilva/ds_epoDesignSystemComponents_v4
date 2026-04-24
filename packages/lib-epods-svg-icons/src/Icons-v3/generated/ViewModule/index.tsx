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
        <path d="M330.45 394.45H437.54V266.45H330.45zM202.45 266.45V394.45H309.54V266.45zM330.45 117.54V245.54H437.54V117.54zM202.45 117.54V245.54H309.54V117.54zM74.45 117.54V245.54H181.54V117.54zM74.45 266.45V394.45H181.54V266.45zM74.45 266.45" />
      </SvgIcon>
    );
  })
);

ViewModule.displayName = 'ViewModule';

export { ViewModule };
export type { IconComponentProps } from '../types';
