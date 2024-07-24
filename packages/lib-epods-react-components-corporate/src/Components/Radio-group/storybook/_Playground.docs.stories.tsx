import React from 'react';
import { Radio } from '../../Radio';
import { RadioGroup } from '../index';
import { RadioGroupProps } from '../types';
import { argTypes } from './config/argTypes';
import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export default {
	title: 'Forms/RadioGroup',
	component: RadioGroup,
	argTypes: argTypes,
};

export const Playground = ({ size, ...args }: RadioGroupProps) => {
	const [value, setValue] = React.useState('1');
	const [useCss] = useStyletron();
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};

	const radioButtonErrorDescription = () => (
		<div className="d-flex align-items-center">
			<MIcon
				icon="error"
				size="12px"
			/>
			<div className="ml-xs">Warning</div>
		</div>
	);

	return (
		<div className="p-m">
			<RadioGroup {...args} name="option" value={args.value || value} size={size} onChange={radioHandler}>
				<Radio
					value="1"
					description={args.error ? radioButtonErrorDescription() : 'Correct description 1'}
				>
					{'Medium label. Medium label.'}
				</Radio>
				<Radio
					value="2"
					description={args.error ? radioButtonErrorDescription() : 'Correct description 2'}
				>
					{'Medium label'}
				</Radio>
			</RadioGroup>
		</div>
	);
};
