import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { IDummyProps } from './types';
import { CheckboxDescription } from './styles';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
import * as meta from '../../meta-data.json';

type EpoType = IDummyProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
	const { overrides } = props;
	const HTMLAttrs = getHTMLAttributes(props);
<<<<<<< HEAD
	const [, theme]: any = useStyletron();
=======
	const [, theme] = useStyletron();
>>>>>>> 85b14020... Fixed the storybook in testing branch

	return (
		<div>
			<Checkbox
				ref={ref}
				{...props}
				checkmarkType="default"
				overrides={
					overrides
						? mergeOverrides(
								customOverrides(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps, theme),
								overrides as any,
						  )
						: customOverrides(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps, theme)
				}
			/>
			{props.description && (
				<CheckboxDescription
					data-epo={`epo-checkbox-${meta.version}`}
					part={`epo-checkbox-${meta.version}`}
					disabled={props.disabled ? 'disabled' : undefined}
					labelplacement={props.labelPlacement}
				>
					{props.description}
				</CheckboxDescription>
			)}
		</div>
	);
});
