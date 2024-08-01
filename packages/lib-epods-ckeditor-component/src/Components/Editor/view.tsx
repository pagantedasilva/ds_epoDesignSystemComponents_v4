import React from 'react';
import { EPOEditor } from './epo-editor';
import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
  return (
    <div data-epo={`epo-editor`} className={props.className}>
      <EPOEditor {...props} />
    </div>
  );
};
