/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const {
		clearable = false,
		required = false,
		error = false,
		positive = false,
		disabled = false,
		rootref,
		...rest
	} = props;

	return (
		<Textarea
			ref={rootref}
			clearable={clearable}
			required={required}
			error={error}
			positive={positive}
			{...rest}
			overrides={overrides(props, disabled)}
		/>
	);
};
