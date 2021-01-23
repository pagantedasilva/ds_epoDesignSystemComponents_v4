import React from 'react';
import { Icon } from '../Icon';
import {
	toggleBaseStyle,
	toggle,
	toggleTgTrack,
	toggleTgTrackI,
	toggleTgInner,
	toggleLabel,
	toggleCheck,
	toggleUnCheck,
	toggleTgTrackDisabled,
} from './styles';

const checkboxOverride = (_props: any, useCss: any) => {
	if (_props.checkmarkIcon) {
		return {
			Checkmark: () => (
				<div>
					<Icon
						color={_props.checked ? _props.checkmarkIconActive || 'black' : 'gray'}
						icon={_props.checkmarkIcon}
					/>
				</div>
			),
		};
	}

	return {
		Checkmark: () => (
			<div
				className={useCss({
					border: 'none',
					backgroundColor: _props.disabled
						? _props.isIndeterminate
							? 'var(--epods--radiobutton-background-hover)'
							: 'var(--epods--radiobutton-background)'
						: _props.checked || _props.isIndeterminate
						? 'var(--epods--color-primary)'
						: 'var(--epods--radiobutton-background)',
					width: '18px',
					height: '18px',
					minWidth: '18px',
					minHeight: '18px',
					borderRadius: '4px',
					margin: 'calc(calc(var(--epods--line-height-h2) - 18px) / 2) 0',
					boxShadow: _props.isFocused ? '0px 0px 1px 3px var(--epods--color-focus)' : 'none',
					cursor: 'pointer',
				})}
			>
				{_props.checked && (
					<Icon
						for="checkboxInset"
						size="18px"
						color={_props.disabled ? 'var(--epods--color-brand-grey)' : 'white'}
						icon={'check'}
					/>
				)}
				{!_props.checked && _props.isIndeterminate && !_props.disabled && (
					<Icon for="checkboxInset" size="18px" color={'white'} icon={'remove'} />
				)}
			</div>
		),
	};
};


export const overrides = (props: any, dataProps: any, dataAria: any, positive: any, negative: any, useCss: any) => {
	return {
		Root: {
			style: toggleBaseStyle,
			props: { className: props.spacing },
		},
		Label: {
			style: toggleLabel(props),
		},
		ToggleTrack: {
			style: props.disabled ? toggleTgTrackDisabled : props.checked ? toggleTgTrack : toggleTgTrackI,
		},
		Toggle: {
			style: ({ $checked }: any) => {
				return toggle($checked);
			},
		},
		Input: {
			style: () => {
				return {
					cursor: 'pointer',
					height: '18px',
					width: '18px',
					margin: 'calc(calc(var(--epods--line-height-h2) - 18px) / 2) 0',
				};
			},
			props: {
				...dataProps,
				...dataAria,
				tabIndex: props.tabIndex || 0,
			},
		},
		ToggleInner: {
			style: toggleTgInner,
			component: ({ $checked }: any) => (
				<span style={$checked ? toggleCheck : toggleUnCheck}>{$checked ? positive : negative}</span>
			),
		},
		...checkboxOverride(props, useCss),
	}
}