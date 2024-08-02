import React from 'react';
import {
  Feedback as BaseFeedback,
  FeedbackProps as BaseFeedbackProps,
} from '@epo/epods-react-components/src/Components/Feedback';

export type FeedbackProps = BaseFeedbackProps;

export const Feedback = React.forwardRef((props: FeedbackProps & { onlyIcon?: boolean }, ref) => {
  const { children, linkOnFooter = true, ...rest } = props;

  return (
    <BaseFeedback {...rest} ref={ref} linkOnFooter={linkOnFooter}>
      {children}
    </BaseFeedback>
  );
});
