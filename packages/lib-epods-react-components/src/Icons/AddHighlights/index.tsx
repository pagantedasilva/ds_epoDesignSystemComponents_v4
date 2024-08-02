import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddHighlights'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M757.444 896c-19.977 0-39.202-7.351-53.905-22.44l-219.008-225.177 212.979-218.601 219.388 224.792c29.026 30.179 29.026 78.928 0 109.493l-107.055 109.493c-14.703 15.089-33.549 22.44-52.399 22.44zM448.341 611.627l-224.665-230.592c-29.402-30.178-29.402-78.929 0.754-110.268-45.989-47.59-92.731-95.177-139.097-142.767h213.357l32.418 33.271c29.403-29.402 76.522-29.018 105.926 0.777l224.286 230.592z"
        />
      </SvgIcon>
    );
  })
);

export const AddHighlights = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddHighlights'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M757.444 896c-19.977 0-39.202-7.351-53.905-22.44l-219.008-225.177 212.979-218.601 219.388 224.792c29.026 30.179 29.026 78.928 0 109.493l-107.055 109.493c-14.703 15.089-33.549 22.44-52.399 22.44zM448.341 611.627l-224.665-230.592c-29.402-30.178-29.402-78.929 0.754-110.268-45.989-47.59-92.731-95.177-139.097-142.767h213.357l32.418 33.271c29.403-29.402 76.522-29.018 105.926 0.777l224.286 230.592z"
        />
      </SvgIcon>
    );
  })
);
