/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const QueuePlayNext = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="QueuePlayNextIcon" ref={ref} {...props}>
        <path d="M512 128L416 32L384 64L448 128L384 192L416 224zM276.90 299.09H340.90V256H276.90V192H235.09V256H171.09V299.09H235.09V363.09H276.90zM448 448C471.04 448 491.09 428.8 491.09 404.90V235.09H448V404.90H64V148.90H384V107.09H340.90V64H171.09V107.09H64A42.66 42.66 0 0 0 20.90 148.90V404.90A42.66 42.66 0 0 0 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

QueuePlayNext.displayName = 'QueuePlayNext';

export { QueuePlayNext };
export type { IconComponentProps } from '../types';
