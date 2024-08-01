import { Primary } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Radio } from '../../Radio';
import { RadioGroup } from '../../Radio-group';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';

export default {
  title: 'Navigation/PriorityContainer/Patterns/Radio Groups',
  component: PriorityContainer,
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        // type: 'code', // It shows all code of story not only the Drawer definition
      },
      description: {
        // component: ''
      },
    },
  },
};

export const RadioGroups = () => {
  const [value, setValue] = useState('');

  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };

  return (
    <div className="resizable border p-l rounded border-dashed" style={{ minHeight: '200px', maxWidth: '600px' }}>
      <PriorityContainer
        minWidth="0"
        dropdown={({ dropdownItems }) => <ToggleDropdownButton children={dropdownItems} />}
      >
        <RadioGroup name="option2" value={value} onChange={radioHandler} align="horizontal">
          <Radio value="1" description="Medium description. Medium description. ">
            Medium label. Medium label.
          </Radio>
        </RadioGroup>

        <RadioGroup name="option2" value={value} onChange={radioHandler} align="horizontal">
          <Radio value="1" description="Medium description. Medium description. ">
            Medium label. Medium label.
          </Radio>
          <Radio value="2" description="Short Description">
            Long label. Very long label. Very very long label.
          </Radio>
        </RadioGroup>
      </PriorityContainer>
    </div>
  );
};
