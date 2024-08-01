import React, { useState } from 'react';

import { RadioGroup } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Forms/RadioGroup/Theme and layout/Descriptions',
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

export const Descriptions = () => {
  const [value, setValue] = useState('');
  const radioHandler = (e) => {
    setValue(e.target.value);
  };
  return (
    <div className="w-8-24 pr-m">
      <FormControlFieldset label="Default:" caption="Radio group caption.">
        <RadioGroup name="option" value={value} onChange={radioHandler}>
          <Radio value="1" description={'Medium description. Medium description.'}>
            Medium label. Medium label.
          </Radio>

          <Radio value="2" description={'Medium description. Medium description.'}>
            Long label. Very long label. Very very long label.
          </Radio>

          <Radio value="3" description={'Medium description. Medium description.'}>
            <div>Radio label</div>
          </Radio>
        </RadioGroup>
      </FormControlFieldset>
    </div>
  );
};
