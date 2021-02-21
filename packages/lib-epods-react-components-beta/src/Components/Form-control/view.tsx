import React from 'react';
import { FormControl } from 'baseui/form-control';
import { IDummyProps } from './types';
import { LabelRequiredDot, LabelRequiredDotError } from './styles';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IDummyProps) => {
	const { children, label, ...rest } = props;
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
				key: props.HtmlKey,
				ref: props.HtmlRef,
				title: props.HtmlTitle,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				className: props.className,
			}}
		>
			<FormControl {...rest} label={finalLabel || <>&nbsp;</>} overrides={overrides}>
				{children}
			</FormControl>
		</div>
	);
};
