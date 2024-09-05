import React from 'react';
import {
  Feedback as BaseFeedback,
  FeedbackProps as BaseFeedbackProps,
} from '@epo/epods-react-components/src/Components/Feedback';

export type FeedbackProps = BaseFeedbackProps;

export const Snackbar = React.forwardRef((props: FeedbackProps & { onlyIcon?: boolean }, ref) => {
  const { children, ...rest } = props;

  return (
    <BaseFeedback {...rest} ref={ref} linkOnFooter={false} displayBlock={false} >
      {children}
    </BaseFeedback>
  );
});
