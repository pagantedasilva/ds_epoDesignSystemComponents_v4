import React, { useState } from 'react';

import { SearchFieldProps } from './types';
import { iconVariant, iconColor, rootStyles, inputRootStyles, buttonRootStyles } from './styles';
import { Input } from '../Input';
import { Button } from '../Button';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { CancelIconComponent } from '../../Utilities/Components/CancelComponent';

export const SearchField = React.forwardRef((props: SearchFieldProps & { onlyIcon?: boolean }, ref) => {
	const {
		size = 'medium',
		buttonIcon = 'search',
		disabled = false,
		onSearch,
		onClearClick,
		clearTooltipPlacement = 'right',
		disableClearTooltip = false,
		...rest
	} = props;
	const [css] = useStyletron();

	const [value, setValue] = useState('');

	const onSearchTrigger = e => {
		if (onSearch && value) {
			onSearch(value, e);
		}
	};

	const inputChangeHandler = e => {
		setValue(e.target.value);
	};

	const keyPressHandler = e => {
		if (e.key === 'Enter') {
			onSearchTrigger(e);
		}
	};

	return (
		<div className={css({ ...rootStyles(props) })}>
			<Input
				ref={ref}
				clearable
				{...rest} //REMOVE probably
				disabled={disabled}
				value={value}
				onChange={inputChangeHandler}
				onKeyPress={keyPressHandler}
				disableFocusRing
				overrides={{
					Root: {
						style: overrideArgs => {
							return { ...inputRootStyles(props, overrideArgs) };
						},
					},
					ClearIcon: {
						component: ({ ...args }: any) => (
							<CancelIconComponent
								disableClearTooltip={disableClearTooltip}
								tooltipContent="Clear"
								placement={clearTooltipPlacement || 'auto'}
								{...args}
								onClick={e => {
									args.onClick(e);
									onClearClick && onClearClick(e);
								}}
							/>
						),
					},
					// Input: { style: { ...inputRootStyles } },
				}}
			/>
			<Button
				onlyIcon
				iconAfter="search"
				disabled={disabled}
				onClick={onSearchTrigger}
				overrides={{
					BaseButton: {
						style: overrideArgs => {
							return { ...buttonRootStyles(props, overrideArgs) };
						},
					},
					EndEnhancer: {
						component: overrideArgs => (
							<MIcon icon={buttonIcon} size={iconVariant(size)} color={iconColor(props)} />
						),
					},
				}}
			/>
		</div>
	);
});
