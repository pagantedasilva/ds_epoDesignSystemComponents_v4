import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M500 534c118.353-116.98 236.568-234.098 354-352l-54-54-144 142c-72-106-144-184-144-184s-298 330-298 554c0 22 4 44 8 66l-136 136 54 54 356-356zM512 746c-32 0-58-14-78-36l-138 136c54 56 132 92 216 92 166 0 298-132 298-298 0-72-30-154-72-234l-154 156c22 20 34 46 34 78 0 58-48 106-106 106z"
        />
      </SvgIcon>
    );
  })
);

export const LocationOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M500 534c118.353-116.98 236.568-234.098 354-352l-54-54-144 142c-72-106-144-184-144-184s-298 330-298 554c0 22 4 44 8 66l-136 136 54 54 356-356zM512 746c-32 0-58-14-78-36l-138 136c54 56 132 92 216 92 166 0 298-132 298-298 0-72-30-154-72-234l-154 156c22 20 34 46 34 78 0 58-48 106-106 106z"
        />
      </SvgIcon>
    );
  })
);
