import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwitchVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 362l150 150-150 150v-108h-256v108l-148-150 148-150v108h256v-108zM768 618l170 172v-556l-170 172v-150c0-24-18-42-42-42h-598c-24 0-42 18-42 42v512c0 24 18 42 42 42h598c24 0 42-18 42-42v-150z"
        />
      </SvgIcon>
    );
  })
);

export const SwitchVideo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwitchVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 362l150 150-150 150v-108h-256v108l-148-150 148-150v108h256v-108zM768 618l170 172v-556l-170 172v-150c0-24-18-42-42-42h-598c-24 0-42 18-42 42v512c0 24 18 42 42 42h598c24 0 42-18 42-42v-150z"
        />
      </SvgIcon>
    );
  })
);
