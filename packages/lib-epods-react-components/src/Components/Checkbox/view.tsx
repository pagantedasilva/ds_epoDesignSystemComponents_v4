import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { IDummyProps } from './types';
import { CheckboxDescription } from './styles';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const [css, theme]: any = useStyletron();

	return (
		<div>
			<Checkbox
				{...props}
				checkmarkType="default"
				overrides={overrides(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps, theme)}
			/>
			{props.description && (
				<CheckboxDescription
					data-epo="epo-checkbox"
					disabled={props.disabled ? 'disabled' : undefined}
					labelplacement={props.labelPlacement}
				>
					{props.description}
				</CheckboxDescription>
			)}
		</div>
	);
};
