import React from 'react';

import { Feedback } from './FeedbackDoc';

export default {
  title: 'Overlays/Feedback/Validations',
  component: Feedback,
};

const feedbackSimpleText = 'Feedback message';

export const Info = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} theme="info" className="w-100" />
  </div>
);

export const Success = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} theme="positive" className="w-100" />
  </div>
);

export const Warning = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} theme="warning" className="w-100" />
  </div>
);

export const Error = () => (
  <div className="p-m">
    <Feedback text={feedbackSimpleText} theme="negative" className="w-100" />
  </div>
);
