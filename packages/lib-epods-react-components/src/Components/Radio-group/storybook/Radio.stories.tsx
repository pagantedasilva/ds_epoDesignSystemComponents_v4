import React, { useState } from 'react';

import { RadioGroup, IPropTypes } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Form/RadioGroup',
	component: RadioGroup,
	argTypes: {
		disabled: { table: { category: 'Theming and layout' } },
		error: { table: { category: 'Theming and layout' } },
		required: { table: { category: 'Theming and layout' } },
		align: { table: { category: 'Theming and layout' } },
		children: { table: { category: 'Content' } },
		items: { table: { category: 'Content' } },
		value: { table: { category: 'Control' } },
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		autoFocus: { table: { category: 'Control' } },
		onBlur: { table: { category: 'Events' }, action: 'onBlur' },
		onChange: { table: { category: 'Events' }, action: 'onChange' },
		onFocus: { table: { category: 'Events' }, action: 'onFocus' },
		onMouseEnter: { table: { category: 'Events' }, action: 'onMouseEnter' },
		onMouseLeave: { table: { category: 'Events' }, action: 'onMouseLeave' },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		legend: { table: { category: 'Root item properties' } },
		name: { table: { disable: true } },
		'input-props': { table: { disable: true } },
		tabIndex: { table: { disable: true } },
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes) => {
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<FormControlFieldset label="Radio Group Label">
			<RadioGroup
				name="option"
				items={[
					{ label: 'label 001', value: '1' },
					{ label: 'label 002', value: '2', disabled: true },
					{
						label: 'label 003',
						value: '3',
						description:
							'Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.',
					},
				]}
				value={args.value || value}
				onChange={radioHandler}
			></RadioGroup>
		</FormControlFieldset>
	);
};

export const CustomDescriptions = () => {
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

export const Vertical = (args: IPropTypes) => {
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<div className="d-flex flex-wrap">
			<div className="w-8-24 pr-m">
				<FormControlFieldset label="Default:" caption="Radio group caption.">
					<RadioGroup name="option" value={value} onChange={radioHandler}>
						<Radio value="1" description="Medium description. Medium description. ">
							Medium label. Medium label.
						</Radio>
						<Radio value="2" description="Short Description">
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="3" description="Large description. Large description. Large description">
							Radio label
						</Radio>
						<Radio value="4">Medium label. Medium label.</Radio>
						<Radio value="5">Long label. Very long label. Very very long label.</Radio>
						<Radio value="6">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div className="w-8-24 pr-m">
				<FormControlFieldset label="Error:" error caption="Radio group caption.">
					<RadioGroup name="option2" value={value} onChange={radioHandler}>
						<Radio value="1" description="Medium description. Medium description. ">
							Medium label. Medium label.
						</Radio>
						<Radio value="2" description="Short Description">
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="3" description="Large description. Large description. Large description">
							Radio label
						</Radio>
						<Radio value="4">Medium label. Medium label.</Radio>
						<Radio value="5">Long label. Very long label. Very very long label.</Radio>
						<Radio value="6">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div className="w-8-24 pr-m">
				<FormControlFieldset disabled label="Disabled:" caption="Radio group caption.">
					<RadioGroup name="option3" value={value} onChange={radioHandler}>
						<Radio value="1" description="Medium description. Medium description. ">
							Medium label. Medium label.
						</Radio>
						<Radio value="2" description="Short Description">
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="3" description="Large description. Large description. Large description">
							Radio label
						</Radio>
						<Radio value="4">Medium label. Medium label.</Radio>
						<Radio value="5">Long label. Very long label. Very very long label.</Radio>
						<Radio value="6">Radio label</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
		</div>
	);
};

export const Horizontal = (args: IPropTypes) => {
	const [css, theme] = useStyletron();
	const [value, setValue] = useState('');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<div className="d-flex flex-wrap">
			<div className="w-24-24 pr-m">
				<FormControlFieldset label="Default:" caption="Radio group caption.">
					<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
						<Radio
							value="1"
							description="Medium description. Medium description. "
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Medium label. Medium label.
						</Radio>
						<Radio
							value="2"
							description="Short Description"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio
							value="3"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
							description="Large description. Large description. Large description"
						>
							Radio label
						</Radio>
						<Radio value="4" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Medium label. Medium label.
						</Radio>
						<Radio value="5" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="6" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Radio label
						</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div className="w-24-24 pr-m">
				<FormControlFieldset label="Error:" error caption="Radio group caption.">
					<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
						<Radio
							value="1"
							description="Medium description. Medium description. "
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Medium label. Medium label.
						</Radio>
						<Radio
							value="2"
							description="Short Description"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio
							value="3"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
							description="Large description. Large description. Large description"
						>
							Radio label
						</Radio>
						<Radio value="4" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Medium label. Medium label.
						</Radio>
						<Radio value="5" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="6" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Radio label
						</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
			<div className="w-24-24 pr-m">
				<FormControlFieldset disabled label="Disabled:" caption="Radio group caption.">
					<RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
						<Radio
							value="1"
							description="Medium description. Medium description. "
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Medium label. Medium label.
						</Radio>
						<Radio
							value="2"
							description="Short Description"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
						>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio
							value="3"
							className={'w-6-24 ' + css({ minWidth: '250px' })}
							description="Large description. Large description. Large description"
						>
							Radio label
						</Radio>
						<Radio value="4" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Medium label. Medium label.
						</Radio>
						<Radio value="5" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Long label. Very long label. Very very long label.
						</Radio>
						<Radio value="6" className={'w-6-24 ' + css({ minWidth: '250px' })}>
							Radio label
						</Radio>
					</RadioGroup>
				</FormControlFieldset>
			</div>
		</div>
	);
};
