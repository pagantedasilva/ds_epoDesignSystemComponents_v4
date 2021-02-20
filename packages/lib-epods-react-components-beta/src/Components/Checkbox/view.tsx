import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { IDummyProps } from './types';
import { CheckboxDescription } from './styles';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const HTMLAttrs = getHTMLAttributes(props)

	return (
		<div key={props.HtmlKey}>
			<Checkbox
				{...props}
				checkmarkType="default"
				overrides={overrides(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps)}
			/>
			<CheckboxDescription data-epo="epo-checkbox" 
				disabled={props.disabled ? 'disabled' : undefined} 
				labelPlacement={props.labelPlacement}>
				{props.description}
			</CheckboxDescription>
		</div>
	);
};
