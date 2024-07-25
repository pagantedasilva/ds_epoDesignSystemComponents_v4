import React, { useState } from 'react';

import { SearchFieldProps } from './types';
import { iconVariant, iconColor, rootStyles, inputRootStyles, buttonRootStyles } from './styles';
import { Input } from '../Input';
import { Button } from '../Button';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export const SearchField = React.forwardRef((props: SearchFieldProps & { onlyIcon?: boolean }, ref) => {
	const { variant = 'medium', buttonIcon = 'search', disabled = false, onSearch, ...rest } = props;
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
				clearable
				{...rest} //REMOVE probably
				disabled={disabled}
				value={value}
				onChange={inputChangeHandler}
				onKeyPress={keyPressHandler}
				overrides={{
					Root: {
						style: { ...inputRootStyles(props) },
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
					BaseButton: { style: { ...buttonRootStyles(props) } },
					EndEnhancer: {
						component: () => (
							<MIcon icon={buttonIcon} variant={iconVariant(props.variant)} color={iconColor(props)} />
						),
					},
				}}
			/>
		</div>
	);
});
