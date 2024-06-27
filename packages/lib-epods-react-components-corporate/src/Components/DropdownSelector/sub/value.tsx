import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ReactElement } from 'react';
import { optionValueStyles } from '../styles';
import { OptionValueProps } from '../types';

export const OptionValue: React.FC<OptionValueProps> = ({ closedDisplayValue }): ReactElement => {
	const [css] = useStyletron();

	return <div className={css(optionValueStyles)}>{closedDisplayValue}</div>;
};
