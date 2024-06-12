import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';
import { CorporateHeaderNavigationItemViewProps } from '../../types';
import { rootStyles, rootSelectedStyles, rootUnselectedStyles, textStyles } from './styles';

const CorporateHeaderNavigationItemTabView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
	value,
	isSelected,
	onClick,
}) => {
	const [css] = useStyletron();

	return (
		<button
			className={css({ ...rootStyles, ...(isSelected ? rootSelectedStyles : rootUnselectedStyles) })}
			onClick={onClick}
		>
			<div className={css({ ...textStyles })}>{value}</div>
		</button>
	);
};

export default CorporateHeaderNavigationItemTabView;
