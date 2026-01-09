import React from 'react';
import {
  Feedback as BaseFeedback,
  FeedbackProps as BaseFeedbackProps,
} from '@epo/epods-react-components/lib/Components/Feedback';
import useScreenSize from '@epo/epods-react-components/lib/Utilities/hooks/useScreenSize';

export type SnackBarProps = Omit<BaseFeedbackProps, 'kind'>;

export const Snackbar = React.forwardRef((props: SnackBarProps & { onlyIcon?: boolean }, ref) => {
  const { children, displayTitleOnTooltip = true, theme, ...rest } = props;

  const { width: viewportWidth } = useScreenSize();
  const isSmallScreen = viewportWidth < 768; // smartphone-sm-breakpoint
  return (
    <BaseFeedback ref={ref} linkOnFooter={isSmallScreen} {...{ displayTitleOnTooltip }} kind={theme} {...rest}>
      {children}
    </BaseFeedback>
  );
});
