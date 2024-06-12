import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';
import { CorporateHeaderNavigationItemViewProps } from '../../types';
import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
	padding: 'var(--epods--space-inset-m)',
};

const CorporateHeaderNavigationItemTabView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
	value,
	isSelected,
	onClick,
}) => {
	const [css] = useStyletron();

	return (
		<div className={css({ ...rootStyles })} onClick={onClick}>
			tab - {isSelected ? 'true' : 'false'} - {value}
		</div>
	);
};

export default CorporateHeaderNavigationItemTabView;
