/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps ) => {
	const dataProps: any = { ...props };
	const dataAria: any = { ...props };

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
