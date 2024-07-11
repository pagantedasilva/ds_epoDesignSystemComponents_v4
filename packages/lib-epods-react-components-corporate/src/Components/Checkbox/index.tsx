import { Checkbox as BaseCheckbox } from '@epo/epods-react-components/src/Components/Checkbox';
import React from 'react';
import { checkboxOverrides } from './overrides';
import { CheckboxProps } from './types';

export const Checkbox = React.forwardRef((props: CheckboxProps, ref) => {
	const { children, id, ...rest } = props;

	return (
		<>
			<BaseCheckbox
				{...rest}
				id={id}
				ref={ref}
				overrides={checkboxOverrides(props)}
				size={'default'}
				checkboxSize={'default'}
			>
				{children}
			</BaseCheckbox>
		</>
	);
});
