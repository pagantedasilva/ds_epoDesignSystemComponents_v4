import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Dropdown } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';
import { MIcon } from '../../Icon';
import { Value } from '../types';
import { Feedback } from '../../Feedback';

export default {
  title: 'Forms/Dropdown/Documentation',
  component: Dropdown,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};


export const Documentation = (args: any) => {

  return (
    <div style={{ width: '100%', height: '300px' }} className="d-flex align-items-center justify-content-center">
        <Feedback link={{ text: 'Open story', url: 'index.html?path=/story/forms-select--playground-lite&id=forms-select--playground-lite' }} text={"Dropdown component is now called Select."} />
    </div>
  );
};
