import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';
import { CorporateHeaderNavigationItemViewProps } from '../../types';

const CorporateHeaderNavigationItemTabView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
	value,
	isSelected,
	onClick,
}) => {
	const [css] = useStyletron();

	return (
		<div onClick={onClick}>
			tab - {isSelected ? 'true' : 'false'} - {value}
		</div>
	);
};

export default CorporateHeaderNavigationItemTabView;
