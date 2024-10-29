import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Annotations = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Annotations'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M870.588 684.472l71.061 84.689c7.479 8.914 10.714 19.178 9.698 30.791-1.079 12.296-6.071 22.185-14.989 29.665l-108.087 90.698c-8.917 7.48-19.52 10.682-31.817 9.607-11.614-1.016-21.158-5.981-28.642-14.896l-71.061-84.689 173.837-145.865zM654.677 780.192l-431.052-513.705 13.985-159.851 159.85 13.986 431.049 513.705-173.833 145.865zM85.333 810.647h497.86l-71.603-85.333h-426.257v85.333zM296.78 469.312h-211.447v-85.333h139.844l71.603 85.333zM85.333 639.981h354.654l-71.604-85.335h-283.050v85.335z" />
      </SvgIcon>
    );
  })
);
