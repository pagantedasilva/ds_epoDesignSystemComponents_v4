import React from 'react';

import { SearchFieldProps } from './types';
import { rootStyles, inputRootStyles, buttonRootStyles } from './styles';
import { Input } from '../Input';
import { Button } from '../Button';
import { useStyletron } from '@epo/epods-react-components/src/Themes';

export const SearchField = React.forwardRef((props: SearchFieldProps & { onlyIcon?: boolean }, ref) => {
	const { size = 'medium', ...rest } = props;
	const [css] = useStyletron();

	return (
		<div className={css({ ...rootStyles })}>
			<Input
				{...rest}
				overrides={{
					Root: {
						style: { ...inputRootStyles },
					},
					// Input: { style: { ...inputRootStyles } },
				}}
			/>
			<Button onlyIcon iconAfter="search" overrides={{ Root: { style: { ...buttonRootStyles } } }} />
		</div>
	);
});
