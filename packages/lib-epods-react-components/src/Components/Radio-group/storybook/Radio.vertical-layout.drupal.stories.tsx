import React, { useState } from 'react';

import { RadioGroup, IPropTypes } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Radio-group/VerticalLayout',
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
        code: `export const VerticalLayout = (args: any) => {
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<div className="d-flex flex-wrap w-100">
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset label="Default:" caption="Caption group" className="h-100 ml-xs">
					<RadioGroup name="option" value={value} onChange={radioHandler}>
						<Radio className="w-100" value="1" description="Optional text">
							Long radio item label
						</Radio>
						<Radio className="w-100" value="2" description="Optional text">
							Radio label
						</Radio>
						<Radio className="w-100" value="4">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset label="Error:" className="h-100 ml-xs" error caption="Optional group text">
					<RadioGroup name="option2" value={value} onChange={radioHandler}>
						<Radio className="w-100" value="1" description="Optional text ">
							Radio label
						</Radio>
						<Radio className="w-100" value="2">
							Radio label
						</Radio>
						<Radio className="w-100" value="4">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset label="Disabled:" className="h-100 ml-xs" disabled caption="Optional group text">
					<RadioGroup name="option3" value={value} onChange={radioHandler}>
						<Radio className="w-100" value="1" description="Optional text">
							Radio label
						</Radio>
						<Radio className="w-100" value="2" description="Optional text">
							Radio label
						</Radio>
						<Radio className="w-100" value="4">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = (args: any) => {
  const [value, setValue] = useState('');
  const radioHandler = (e: any) => {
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
            <Radio className="w-100" value="2">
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
