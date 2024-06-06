import React, { Children } from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../../../Button';
import { CorporateHeaderNavigationItemViewProps } from '../../types';

const CorporateHeaderNavigationItemView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
	value,
	hasChildren,
	isSelected,
	onClick,
}) => {
	const [css] = useStyletron();

	return (
		<div onClick={onClick}>
			{isSelected ? 'true' : 'false'} - {value}
		</div>
	);
};

export default CorporateHeaderNavigationItemView;
