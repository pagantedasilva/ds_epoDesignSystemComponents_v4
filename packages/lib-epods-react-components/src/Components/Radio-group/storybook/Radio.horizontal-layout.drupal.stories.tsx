import React, { useState } from 'react';

import { RadioGroup, IPropTypes } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Radio-group/HorizontalLayout',
  component: Radio,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const HorizontalLayout = (args: IPropTypes) => {
	const [css, theme] = useStyletron();
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<>
			<FormControlFieldset className="mb-m w-fitcontent mw-100" label="Default:" caption="Optional group text">
				<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
					<Radio
						value="1"
						description="Optional text"
						className="mr-m"
					>
						Long radio item label
					</Radio>
					<Radio
						value="2"
						description="Optional text"
						className="mr-m"
					>
						Radio label
					</Radio>
					<Radio value="4" className="mr-m">
						Radio label
					</Radio>
				</RadioGroup>
			</FormControlFieldset>
			<FormControlFieldset className="mb-m w-fitcontent mw-100" label="Error:" error caption="Optional group text">
				<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
					<Radio
						value="1"
						description="Optional text"
						className="mr-m"
					>
						Radio label
					</Radio>
					<Radio
						value="2"
						className="mr-m"
					>
						Radio label
					</Radio>
					<Radio value="4" className="mr-m">
						Radio label
					</Radio>
				</RadioGroup>
			</FormControlFieldset>
			<FormControlFieldset className="mb-m w-fitcontent mw-100" disabled label="Disabled:" caption="Optional group text">
				<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
					<Radio
						value="1"
						description="Optional text"
						className="mr-m"
					>
						Radio label
					</Radio>
					<Radio
						value="2"
						description="Optional text"
						className="mr-m"
					>
						Radio label
					</Radio>
					<Radio value="4" className="mr-m">
						Radio label
					</Radio>
				</RadioGroup>
			</FormControlFieldset>
		</>
	);
};`,
      },
    },
  },
};

export const Example = (args: IPropTypes) => {
  const [css, theme] = useStyletron();
  const [value, setValue] = useState('');
  const radioHandler = (e: any) => {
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
          <Radio value="2" className="mr-m">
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
