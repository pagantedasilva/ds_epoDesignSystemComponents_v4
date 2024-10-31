import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ThumbUpOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbUpOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M213.333 640v-512h-170.667v512h170.667zM384 128c-47.128 0-85.333 38.205-85.333 85.333v0 426.667c0 23.467 9.387 44.8 25.173 60.16l280.747 281.173 45.227-45.227c11.52-11.52 18.773-27.307 18.773-44.8l-1.28-13.653-40.533-194.987h269.227c47.36 0 85.333-38.4 85.333-85.333v-85.333c0-11.093-2.133-21.333-5.973-31.147l-128.853-300.8c-12.8-30.72-43.093-52.053-78.507-52.053h-384zM384 213.333h385.28l126.72 298.667v85.333h-375.040l48.213 226.987-185.173-185.6v-425.387z" />
      </SvgIcon>
    );
  })
);
