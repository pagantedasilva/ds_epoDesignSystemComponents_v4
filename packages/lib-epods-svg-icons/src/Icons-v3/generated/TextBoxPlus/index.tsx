/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TextBoxPlus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextBoxPlusIcon" ref={ref} {...props}>
        <path d="M352 224H394.66V160H458.66V117.33H394.66V53.33H352V117.33H288V160H352zM245.33 160V202.66H138.66V160zM352 288H138.66V245.33H302.93A128 128 0 0 1 262.4 74.66H96A42.66 42.66 0 0 0 53.33 117.33V416C53.33 439.46 72.53 458.66 96 458.66H394.66A42.66 42.66 0 0 0 437.33 416V249.6A128 128 0 0 1 373.33 266.66L352 264.96zM352 330.66V373.33H138.66V330.66zM352 330.66" />
      </SvgIcon>
    );
  })
);

TextBoxPlus.displayName = 'TextBoxPlus';

export { TextBoxPlus };
export type { IconComponentProps } from '../types';
