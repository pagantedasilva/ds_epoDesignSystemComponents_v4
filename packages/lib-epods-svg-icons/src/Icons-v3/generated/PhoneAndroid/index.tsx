/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhoneAndroid = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhoneAndroidIcon" ref={ref} {...props}>
        <path d="M368 128V427.09H144V128zM299.09 64V84.90H212.90V64zM340.90 491.09C375.89 491.09 404.90 462.08 404.90 427.09V84.90C404.90 49.92 375.89 20.90 340.90 20.90H171.09C136.10 20.90 107.09 49.92 107.09 84.90V427.09C107.09 462.08 136.10 491.09 171.09 491.09zM340.90 491.09" />
      </SvgIcon>
    );
  })
);

PhoneAndroid.displayName = 'PhoneAndroid';

export { PhoneAndroid };
export type { IconComponentProps } from '../types';
