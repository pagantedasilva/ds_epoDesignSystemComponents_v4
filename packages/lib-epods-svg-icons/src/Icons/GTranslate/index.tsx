import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const GTranslate = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GTranslate'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M896 170v556c0 24-18 42-42 42h-376l50-172h82v44h46v-44h154v-44h-54c-14-54-44-106-82-150l116-114-30-32-116 114-38-38 34-118-86-86h300c24 0 42 18 42 42zM596 506c10-20 26-46 48-72 52 62 66 118 66 118h-170l14-46h42zM564 474l26-94 24 22c-20 22-36 46-50 72zM474 572c0 9.841-0.281 22.561-4 30h-168v-66h94c-6-26-32-64-90-64-56 0-102 48-102 104s46 104 102 104c32 0 52-14 64-26l4-2 52 50-4 2c-32 30-72 46-116 46-96 0-174-78-174-174s78-174 174-174c98 0 168 70 168 170zM854 810c46 0 84-38 84-84v-556c0-46-38-84-84-84h-342l-42 128h-300c-46 0-84 38-84 84v556c0 46 38 84 84 84h256l38-128h390z" />
      </SvgIcon>
    );
  })
);
