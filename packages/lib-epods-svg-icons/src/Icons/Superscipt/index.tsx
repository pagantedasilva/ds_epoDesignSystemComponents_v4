import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Superscipt = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Superscipt'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M810.667 640v85.333c0 12.089 4.087 22.222 12.267 30.4s18.313 12.267 30.4 12.267h85.333v42.667h-128v42.667h128c12.087 0 22.221-4.089 30.4-12.267s12.267-18.311 12.267-30.4v-42.667c0-12.089-4.087-22.222-12.267-30.4s-18.313-12.267-30.4-12.267h-85.333v-42.667h128v-42.667h-170.667zM250.667 170.667l197.333 310.4-183.467 286.933h113.067l132.267-213.333h4.267l131.2 213.333h114.133l-184.533-286.933 198.4-310.4h-114.133l-145.067 231.467h-4.267l-145.067-231.467h-114.133z" />
      </SvgIcon>
    );
  })
);
