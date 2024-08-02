import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Colorize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M296 214l344 344-82 82-344-344zM884 784c16-16 18-42 0-60l-134-134 82-82-60-60-60 60-382-380h-202v202l380 382-60 60 60 60 82-82 134 134c16 16 44 16 60 0z"
        />
      </SvgIcon>
    );
  })
);

export const Colorize = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Colorize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M296 214l344 344-82 82-344-344zM884 784c16-16 18-42 0-60l-134-134 82-82-60-60-60 60-382-380h-202v202l380 382-60 60 60 60 82-82 134 134c16 16 44 16 60 0z"
        />
      </SvgIcon>
    );
  })
);
