/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddAPhoto = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddAPhotoIcon" ref={ref} {...props}>
        <path d="M209.06 212.90A68.26 68.26 0 0 0 276.90 282.02A69.12 69.12 0 0 0 346.02 212.90A68.26 68.26 0 0 0 276.90 145.06A67.41 67.41 0 0 0 209.06 212.90M276.90 107.09A106.24 106.24 0 1 1 276.90 320A106.66 106.66 0 0 1 171.09 212.90C171.09 154.02 218.02 107.09 276.90 107.09M128 299.09V363.09H192V427.09H340.90L379.94 384H448C471.04 384 491.09 363.94 491.09 340.90V84.90C491.09 62.08 471.04 43.09 448 43.09H107.09A42.66 42.66 0 0 0 64 84.90V299.09zM64 427.09V491.09H107.09V427.09H171.09V384H107.09V320H64V384H0V427.09zM64 427.09" />
      </SvgIcon>
    );
  })
);

AddAPhoto.displayName = 'AddAPhoto';

export { AddAPhoto };
export type { IconComponentProps } from '../types';
