import React from 'react';

import { Notification } from '../index';

export default {
  title: 'Overlays/Notification/Custom Content',
  component: Notification,
};

export const CustomTextContent = () => (
  <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
    <Notification type="warning" title="Access via EPO smart card stops on 31. Dec 2024" showIcon closeable={false}>
      <div className="pb-m">
        EPO online services can be accessed using either an EPO smart card or two-factor authentication. Support for EPO
        smart cards will end on 31 December 2024, after which our online services will only be accessible via two-factor
        authentication. <a href="#">Switch to two-factor authentication</a> today. For more information, please refer to
        these <a href="#">frequently asked questions</a>, which also include details about using smart cards for
        national office filing.
      </div>
      <div className="text-semibold text-medium">Changes to our filing tools.</div>
      <div className="text-small">
        The Webform Filing tool and the Online Filing software (eOLF) version 5.14 will be discontinued and will no
        longer be available for filing with the EPO from 1 January 2025. Our <a href="#">Online Filing 2.0</a> tool
        provides all its features and more!
      </div>
    </Notification>
  </div>
);

export const CustomAction = () => (
  <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
    <Notification
      type="information"
      title="Did you know?"
      link={{
        url: 'javascript:void(0)',
        text: 'Guidelines archive',
      }}
      showIcon
      closeable={false}
    >
      Our archive of the Guidelines for examination (EPC) goes back to the year 2001.
    </Notification>
  </div>
);
