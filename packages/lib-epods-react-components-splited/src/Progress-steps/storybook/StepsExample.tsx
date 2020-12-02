import React from 'react';
import { ProgressSteps as EpoProgressSteps } from '..';
import { Step as EpoStep } from '../../Step';
import { NumberedStep as EpoNumberedStep } from '../../Numbered-steps';
import { Button as EpoButton } from '../../Button';
import { boolean, number } from '@storybook/addon-knobs';

export const NumberedSteps = () => {
	// Progress Steps
	const [currentA, setCurrentA] = React.useState(0);

	return (
		<EpoProgressSteps current={currentA}>
			<EpoNumberedStep title="Verify Address">
				<p>Address on file: 1455 Market Street</p>
				<EpoButton theme="large secondary" onClick={() => setCurrentA(1)}>
					Next
				</EpoButton>
			</EpoNumberedStep>
			<EpoNumberedStep title="Verify Payment">
				<p>Payment verified</p>
				<EpoButton theme="large secondary" onClick={() => setCurrentA(0)}>
					Previous
				</EpoButton>
				<EpoButton theme="large secondary" onClick={() => setCurrentA(2)}>
					Next
				</EpoButton>
			</EpoNumberedStep>
			<EpoNumberedStep title="Finish Payment">
				<p>Payment verified</p>
				<EpoButton theme="large secondary" onClick={() => setCurrentA(1)}>
					Previous
				</EpoButton>
				<EpoButton theme="normal tertiary" onClick={() => setCurrentA(0)}>
					Finish
				</EpoButton>
			</EpoNumberedStep>
		</EpoProgressSteps>
	);
};

export const ProgressSteps = () => {
	// Progress Steps
	const [currentB, setCurrentB] = React.useState(0);

	return (
		<EpoProgressSteps current={currentB} allowed={boolean('allowed', true)} displayMode={number('mode', 0)}>
			<EpoStep title="Verify Address">
				<p>Address on file: 1455 Market Street</p>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(1)}
					allowed={boolean('allowed 1 - Next', true)}
					displayMode={number('mode 1 - Next', 0)}
				>
					Next
				</EpoButton>
			</EpoStep>
			<EpoStep title="Verify Payment">
				<p>Payment verified</p>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(0)}
					allowed={boolean('allowed 2 - Payment verified', true)}
					displayMode={number('mode 2 - Payment verified', 0)}
				>
					Previous
				</EpoButton>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(2)}
					allowed={boolean('allowed 2 - Previous', true)}
					displayMode={number('mode 2 - Previous', 0)}
				>
					Next
				</EpoButton>
			</EpoStep>
			<EpoStep title="Finish Payment">
				<p>Payment verified</p>
				<EpoButton theme="large secondary" onClick={() => setCurrentB(1)}>
					Previous
				</EpoButton>
				<EpoButton theme="normal tertiary" onClick={() => setCurrentB(0)}>
					Finish
				</EpoButton>
			</EpoStep>
		</EpoProgressSteps>
	);
};
