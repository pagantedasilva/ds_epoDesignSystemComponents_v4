import React from 'react';
import { FormControl } from 'baseui/form-control';
import { IDummyProps } from './types';
import { LabelRequiredDot, LabelRequiredDotError } from './styles';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, label, overrides: passedOverrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	let finalLabel = label;

	if (props.required) {
		if (props.error) {
			finalLabel = (
				<>
					{label}
					<LabelRequiredDotError>•</LabelRequiredDotError>
				</>
			);
		} else {
			finalLabel = (
				<>
					{label}
					<LabelRequiredDot>•</LabelRequiredDot>
				</>
			);
		}
	}
	return (
		<div
			{...{
				id: props.id,
				'data-epo': 'epo-form-control',
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				className: props.className,
			}}
		>
			<FormControl
				ref={ref}
				{...rest}
				label={finalLabel || <>&nbsp;</>}
				// @ts-ignore
				overrides={mergeOverrides(overrides(props), passedOverrides)}
			>
				{children}
			</FormControl>
		</div>
	);
});
