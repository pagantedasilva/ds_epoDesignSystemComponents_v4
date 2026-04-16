import React from 'react';

import { Feedback } from './FeedbackDoc';

export default {
  title: 'Overlays/Feedback/Validations',
  component: Feedback,
};

const feedbackSimpleText = 'Feedback message';

export const Info = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} kind="info" className="w-100" />
  </div>
);

export const Success = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} kind="positive" className="w-100" />
  </div>
);

export const Warning = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} kind="warning" className="w-100" />
  </div>
);

export const Error = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} kind="negative" className="w-100" />
  </div>
);
