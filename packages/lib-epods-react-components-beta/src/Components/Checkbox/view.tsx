import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { useStyletron, BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxDescription,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;
const CheckboxComponent = (props: EpoType & IOpenInterface) => {
	const [css] = useStyletron();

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

	return (
		<BaseProvider theme={Theme}>
			<div>
			<Checkbox
				{...props}
				checkmarkType="default"
				overrides={{
					Root: {
						style: ({ $theme }) => {
							return CheckboxRoot($theme);
						},
						props: {
							className: props.className || props.spacing,
							'data-epo': 'epo-checkbox',
							key: props.HtmlKey,
							ref: props.HtmlRef,
						},
					},
					Label: {
						style: ({ $theme, $disabled }) => {
							return CheckboxLabel($theme, $disabled);
						},
					},
					Checkmark: {
						component: props.checkmarkIcon
							? ({ $isFocused, $disabled, $checked }: any) => {
									return (
										//TODO: find a way of using:
										// - theme.checkbox.tickIconFont
										<CheckboxCustomIcon
											isFocused={$isFocused}
											disabled={$disabled}
											className={'material-icons'}
											checkmarkIconActive={props.checkmarkIconActive}
											checked={$checked}
										>
											{props.checkmarkIcon}
										</CheckboxCustomIcon>
									);
							  }
							: undefined,
						style: ({
							$theme,
							$isFocused,
							$isHovered,
							$isActive,
							$disabled,
							$checked,
							$isIndeterminate,
						}) => {
							return CheckboxCheckmark(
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
						props: {							
							...dataAria,
							children: (
								//TODO: find a way of using:
								// - theme.checkbox.tickIconFont (you need to put a const inside className "css(ConstName())")
								<CheckboxIcon className={"material-icons"}>
									{props.checked ? 'checked' : props.isIndeterminate ? 'remove' : null}
								</CheckboxIcon>
							),
						},
					},
					Input: {
						style: ({ $theme }) => {
							return CheckboxInput($theme);
						},
						props: {
							...dataProps,
							tabIndex: props.tabIndex || 0,
							role: props.role,
						},
					},
				}}
			/>
			<CheckboxDescription data-epo="epo-checkbox" disabled={props.disabled ? 'disabled' : undefined}>
				{props.description}
			</CheckboxDescription>
			</div>
		</BaseProvider>
	);
};

export default CheckboxComponent;
