/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AttachFile = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AttachFileIcon" ref={ref} {...props}>
        <path d="M352 384H384V139.09A117.33 117.33 0 1 0 148.90 139.09V404.90C148.90 451.84 187.94 491.09 235.09 491.09S320 452.05 320 404.90V180.90A53.33 53.33 0 0 0 267.09 128A54.18 54.18 0 0 0 212.90 180.90V384H244.90V180.90A21.33 21.33 0 0 1 267.09 160C279.04 160 288 168.96 288 180.90V404.90A54.18 54.18 0 0 1 235.09 459.09A55.46 55.46 0 0 1 180.90 404.90V139.09C180.90 92.16 219.94 52.90 267.09 52.90S352 91.94 352 139.09zM352 384" />
      </SvgIcon>
    );
  })
);

AttachFile.displayName = 'AttachFile';

export { AttachFile };
export type { IconComponentProps } from '../types';
