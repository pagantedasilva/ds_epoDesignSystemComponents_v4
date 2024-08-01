import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbDownOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 384v512h170.667v-512h-170.667zM640 896c47.128 0 85.333-38.205 85.333-85.333v0-426.667c0-23.467-9.387-44.8-25.173-60.16l-280.747-281.173-45.227 45.227c-11.52 11.52-18.773 27.307-18.773 45.227l1.28 13.227 40.533 194.987h-269.227c-47.36 0-85.333 38.4-85.333 85.333v85.333c0 11.093 2.133 21.333 5.973 31.147l128.853 300.8c12.8 30.72 43.093 52.053 78.507 52.053h384zM640 810.667h-385.28l-126.72-298.667v-85.333h374.613l-48.213-226.987 185.6 185.6v425.387z"
        />
      </SvgIcon>
    );
  })
);

export const ThumbDownOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbDownOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 384v512h170.667v-512h-170.667zM640 896c47.128 0 85.333-38.205 85.333-85.333v0-426.667c0-23.467-9.387-44.8-25.173-60.16l-280.747-281.173-45.227 45.227c-11.52 11.52-18.773 27.307-18.773 45.227l1.28 13.227 40.533 194.987h-269.227c-47.36 0-85.333 38.4-85.333 85.333v85.333c0 11.093 2.133 21.333 5.973 31.147l128.853 300.8c12.8 30.72 43.093 52.053 78.507 52.053h384zM640 810.667h-385.28l-126.72-298.667v-85.333h374.613l-48.213-226.987 185.6 185.6v425.387z"
        />
      </SvgIcon>
    );
  })
);
