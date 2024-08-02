import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewspaperVariantOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M845.749 804.030v-584.067h-667.498v584.067h667.498zM845.749 887.469h-667.498c-46.31 0-83.435-37.127-83.435-83.435v-584.067c0-46.308 37.127-83.435 83.435-83.435h667.498c46.31 0 83.435 37.127 83.435 83.435v584.067c0 46.308-37.127 83.435-83.435 83.435zM762.314 386.841h-500.626v-83.435h500.626v83.435zM428.566 720.592h-166.875v-250.317h166.875v250.317zM512.001 637.155h250.314v83.435h-250.314v-83.435zM762.314 553.717h-250.314v-83.435h250.314v83.435z"
        />
      </SvgIcon>
    );
  })
);

export const NewspaperVariantOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewspaperVariantOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M845.749 804.030v-584.067h-667.498v584.067h667.498zM845.749 887.469h-667.498c-46.31 0-83.435-37.127-83.435-83.435v-584.067c0-46.308 37.127-83.435 83.435-83.435h667.498c46.31 0 83.435 37.127 83.435 83.435v584.067c0 46.308-37.127 83.435-83.435 83.435zM762.314 386.841h-500.626v-83.435h500.626v83.435zM428.566 720.592h-166.875v-250.317h166.875v250.317zM512.001 637.155h250.314v83.435h-250.314v-83.435zM762.314 553.717h-250.314v-83.435h250.314v83.435z"
        />
      </SvgIcon>
    );
  })
);
