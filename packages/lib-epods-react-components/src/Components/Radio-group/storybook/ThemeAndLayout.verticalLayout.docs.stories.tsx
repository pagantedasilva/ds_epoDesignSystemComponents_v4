import React, { useState } from 'react';

import { RadioGroup } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Forms/RadioGroup/Theme and layout/Vertical Layout',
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

export const VerticalLayout = () => {
  const [value, setValue] = useState('');
  const radioHandler = (e) => {
    setValue(e.target.value);
  };
  return (
    <div className="d-flex flex-wrap w-100">
      <div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
        <FormControlFieldset label="Default:" caption="Caption group" className="h-100 ml-xs">
          <RadioGroup name="option" value={value} onChange={radioHandler}>
            <Radio className="w-100" value="1" description="Optional text">
              Long radio-group item label
            </Radio>
            <Radio className="w-100" value="2" description="Optional text">
              Radio label
            </Radio>
            <Radio className="w-100" value="4">
              Radio label
            </Radio>
          </RadioGroup>
        </FormControlFieldset>
      </div>
      <div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
        <FormControlFieldset label="Error:" className="h-100 ml-xs" error caption="Optional group text">
          <RadioGroup name="option2" value={value} onChange={radioHandler}>
            <Radio className="w-100" value="1" description="Optional text ">
              Long radio-group item label
            </Radio>
            <Radio className="w-100" description="Optional text" value="2">
              Radio label
            </Radio>
            <Radio className="w-100" value="4">
              Radio label
            </Radio>
          </RadioGroup>
        </FormControlFieldset>
      </div>
      <div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
        <FormControlFieldset label="Warning:" className="h-100 ml-xs" warning caption="Optional group text">
          <RadioGroup name="option4" value={value} onChange={radioHandler} warning>
            <Radio className="w-100" value="1" description="Optional text ">
              Long radio-group item label
            </Radio>
            <Radio className="w-100" description="Optional text" value="2">
              Radio label
            </Radio>
            <Radio className="w-100" value="4">
              Radio label
            </Radio>
          </RadioGroup>
        </FormControlFieldset>
      </div>
      <div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
        <FormControlFieldset label="Disabled:" className="h-100 ml-xs" disabled caption="Optional group text">
          <RadioGroup name="option3" value={value} onChange={radioHandler}>
            <Radio className="w-100" value="1" description="Optional text">
              Long radio-group item label
            </Radio>
            <Radio className="w-100" value="2" description="Optional text">
              Radio label
            </Radio>
            <Radio className="w-100" value="4">
              Radio label
            </Radio>
          </RadioGroup>
        </FormControlFieldset>
      </div>
    </div>
  );
};
