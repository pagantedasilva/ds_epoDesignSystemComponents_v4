import React from 'react';
import { Radio } from 'baseui/radio';
import { BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { RadioCheckmark, RadioCheckmarkInner, RadioDescription, RadioInput, RadioLabel, RadioRoot } from './styles';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType & IOpenInterface) => {
	const { displayMode, allowed } = props;

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function(key) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	Object.keys(dataAria).map(function(key) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return displayMode === 1 && allowed === false ? null : (
		<BaseProvider theme={Theme}>
			<Radio
				{...props}
				overrides={{
					Root: {
						style: ({ $theme }) => {
							return RadioRoot($theme);
						},
						props: {
							className: props.className || props.spacing,
							'data-epo': 'epo-radio',
							key: props.key,
							ref: props.ref,
							id: props.id,
						},
					},
					Label: {
						style: ({ $theme, $disabled }) => {
							return RadioLabel($theme, $disabled, props);
						},
					},
					Input: {
						style: ({ $theme }) => {
							return RadioInput($theme, props);
						},
						props: {
							...dataProps,
							...dataAria,
							tabIndex: props.tabIndex || 0,
							role: props.role,
						},
					},
					Description: {
						style: ({ $theme }) => {
							return {
								...RadioDescription($theme),
							};
						},
						props: {
							'data-epo': 'epo-radio',
						},
					},
					RadioMarkOuter: {
						style: ({
							$theme,
							$isFocused,
							$isHovered,
							$isActive,
							$disabled,
							$checked,
							$isIndeterminate,
						}) => {
							return RadioCheckmark(
								$theme,
								$isFocused,
								$isHovered,
								$isActive,
								$disabled,
								$checked,
								$isIndeterminate,
								props,
							);
						},
					},
					RadioMarkInner: {
						style: ({ $theme, $disabled, $checked }) => {
							return {
								...RadioCheckmarkInner($theme, $disabled, $checked),
							};
						},
					},
				}}
			></Radio>
		</BaseProvider>
	);
};

export default View;
