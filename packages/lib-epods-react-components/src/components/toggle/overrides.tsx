import React from 'react';
import { Icon } from 'components/icon/view';

export const checkboxOverride = (_props: any, useCss: any) => {
	console.log('checkboxOverride', _props);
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
					// display: 'inline-table',
					margin: 'calc(calc(var(--epods--line-height-h2) - 18px) / 2) 0',
					boxShadow: _props.isFocused ? '0px 0px 2px 1px var(--epods--color-primary)' : 'none',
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
