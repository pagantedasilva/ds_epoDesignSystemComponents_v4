import React, { useState } from 'react';

import { RadioGroup } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Forms/RadioGroup/Theme and layout/Horizontal Layout',
  component: Radio,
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

export const HorizontalLayout = () => {
  const [value, setValue] = useState('');
  const radioHandler = (e) => {
    setValue(e.target.value);
  };
  return (
    <>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" label="Default:" caption="Optional group text">
        <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
          <Radio value="1" description="Optional text" className="mr-m">
            Long radio-group item label
          </Radio>
          <Radio value="2" description="Optional text" className="mr-m">
            Radio label
          </Radio>
          <Radio value="4" className="mr-m">
            Radio label
          </Radio>
        </RadioGroup>
      </FormControlFieldset>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" label="Error:" error caption="Optional group text">
        <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
          <Radio value="1" description="Optional text" className="mr-m">
            Long radio-group item label
          </Radio>
          <Radio value="2" description="Optional text" className="mr-m">
            Radio label
          </Radio>
          <Radio value="4" className="mr-m">
            Radio label
          </Radio>
        </RadioGroup>
      </FormControlFieldset>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" label="Warning:" warning caption="Optional group text">
        <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'} warning>
          <Radio value="1" description="Optional text" className="mr-m">
            Long radio-group item label
          </Radio>
          <Radio value="2" description="Optional text" className="mr-m">
            Radio label
          </Radio>
          <Radio value="4" className="mr-m">
            Radio label
          </Radio>
        </RadioGroup>
      </FormControlFieldset>
      <FormControlFieldset
        className="mb-m w-fitcontent mw-100"
        disabled
        label="Disabled:"
        caption="Optional group text"
      >
        <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
          <Radio value="1" description="Optional text" className="mr-m">
            Long radio-group item label
          </Radio>
          <Radio value="2" description="Optional text" className="mr-m">
            Radio label
          </Radio>
          <Radio value="4" className="mr-m">
            Radio label
          </Radio>
        </RadioGroup>
      </FormControlFieldset>
    </>
  );
};
