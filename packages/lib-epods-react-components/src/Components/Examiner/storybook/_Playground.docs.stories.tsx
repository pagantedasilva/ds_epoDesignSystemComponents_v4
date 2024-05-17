import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { Examiner, ExaminerProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
	title: 'EPO/Examiner',
	component: Examiner,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({ ...args }: ExaminerProps) => {
	const [signal, setSignal] = React.useState(false);
	return (
		<>
			<div className="m-s mb-l p-m d-inl ine-flex align-items-center resizable-x border border-info border-dashed rounded">
				<Examiner {...args} truncateOnSignal={signal} ></Examiner>
			</div>
			<div className="m-s mb-l p-m d-inl ine-flex align-items-center resizable-x border border-info border-dashed rounded">
				<Examiner {...args} name="JuanAntonio surname01 surname02" truncateOnSignal={signal} ></Examiner>
			</div>
			{args.truncateOnSignal && <Button className="ml-s" theme="secondary" onClick={(e) => { setSignal(e) }} >Send signal</Button>}
		</>
	);
};



