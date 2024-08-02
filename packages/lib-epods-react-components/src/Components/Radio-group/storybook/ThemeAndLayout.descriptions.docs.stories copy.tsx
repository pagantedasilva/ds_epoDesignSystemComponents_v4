import React, { useState } from 'react';

import { RadioGroup, IPropTypes } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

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
      source: {
        type: 'code',
        code: `export const Descriptions = () => {
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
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
};`,
      },
    },
  },
};

export const Descriptions = () => {
  const [value, setValue] = useState('');
  const radioHandler = (e: any) => {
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
