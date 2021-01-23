/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps, IOpenInterface } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps & IOpenInterface) => {
	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	const { clearable = false, required = false, error = false, positive = false, disabled = false, ...rest } = props;

	return (
		<Textarea
			clearable={clearable}
			required={required}
			error={error}
			positive={positive}
			{...rest}
			overrides={overrides(props, dataProps, dataAria, disabled)}
		/>
	);
};
