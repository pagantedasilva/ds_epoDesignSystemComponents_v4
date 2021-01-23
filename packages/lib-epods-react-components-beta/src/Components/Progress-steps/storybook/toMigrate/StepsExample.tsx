import React, { useState } from 'react';
import { ProgressSteps as EpoProgressSteps } from '../../';
import { Step as EpoStep } from '../../../Step';
import { NumberedStep as EpoNumberedStep } from '../../../Numbered-steps';
import { Button as EpoButton } from '../../../Button';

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
		<EpoProgressSteps current={currentB} allowed={true} displayMode={0}>
			<EpoStep title="Verify Address">
				<p>Address on file: 1455 Market Street</p>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(1)}
					allowed={true}
					displayMode={0}
				>
					Next
				</EpoButton>
			</EpoStep>
			<EpoStep title="Verify Payment">
				<p>Payment verified</p>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(0)}
					allowed={true}
					displayMode={0}
				>
					Previous
				</EpoButton>
				<EpoButton
					theme="large secondary"
					onClick={() => setCurrentB(2)}
					allowed={true}
					displayMode={0}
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
