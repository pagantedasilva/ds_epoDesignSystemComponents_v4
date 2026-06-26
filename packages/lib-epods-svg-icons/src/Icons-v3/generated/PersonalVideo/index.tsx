/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonalVideo = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonalVideoIcon" ref={ref} {...props}>
        <path d="M448 148.90V404.90H64V148.90zM448 448C471.04 448 491.09 428.8 491.09 404.90L490.02 148.90C490.02 126.08 470.82 107.09 448 107.09H340.90V64H171.09V107.09H64A42.66 42.66 0 0 0 20.90 148.90V404.90A42.66 42.66 0 0 0 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

PersonalVideo.displayName = 'PersonalVideo';

export { PersonalVideo };
export type { IconComponentProps } from '../types';
