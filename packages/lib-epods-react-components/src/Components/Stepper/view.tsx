import React from 'react';

import { useStyletron } from 'baseui';

import { Steps } from 'primereact/steps';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = (props: IDummyProps) => {
	const { rootref, testId = 'epo-step', model, variant, ...rest } = props;
	const cssVersion = `epo-stepper-${meta.version}`;
	let stepShape = '';
	let stepContent = '';
	let stepAlignment = '';
	switch (variant) {
		case 'circle-number':
			stepShape = 'circle';
			break;
		case 'dot':
			stepShape = 'circle';
			stepContent = 'no-content';
			break;
		case 'square-icon-center':
			stepContent = 'content-icon';
			break;
		case 'square-icon-left':
			stepContent = 'content-icon';
			stepAlignment = 'alignment-left';
			break;
	}

	return (
		<div data-testid={testId} data-epo={cssVersion} className={cssVersion}>
			<Steps
				ref={rootref}
				{...rest}
				model={model}
				className={`${stepShape} ${stepContent} ${stepAlignment}`}
				{...getBaseCustomProps(props)}
			/>
		</div>
	);
};
