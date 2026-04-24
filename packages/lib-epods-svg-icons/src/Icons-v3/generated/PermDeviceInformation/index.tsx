/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PermDeviceInformation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PermDeviceInformationIcon" ref={ref} {...props}>
        <path d="M363.09 107.09V404.90H148.90V107.09zM363.09 490.02C385.92 490.02 404.90 470.82 404.90 448V64C404.90 40.96 385.92 20.90 363.09 20.90H148.90A42.66 42.66 0 0 0 107.09 64V448C107.09 471.04 126.08 491.09 148.90 491.09zM276.90 276.90V148.90H235.09V276.90zM276.90 363.09V320H235.09V363.09zM276.90 363.09" />
      </SvgIcon>
    );
  })
);

PermDeviceInformation.displayName = 'PermDeviceInformation';

export { PermDeviceInformation };
export type { IconComponentProps } from '../types';
