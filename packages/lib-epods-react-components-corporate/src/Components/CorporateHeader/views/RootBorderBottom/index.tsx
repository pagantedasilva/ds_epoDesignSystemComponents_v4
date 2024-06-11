import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';
import { StyleObject } from 'src/Themes';
import { BorderBottomProps } from '../../types';

const rootStyles: StyleObject = {
	height: '2px',
	width: '100%',
	display: 'flex',
};

const rightStyles: StyleObject = {
	height: '100%',
	flexGrow: '1',
	backgroundColor: 'var(--epods--color-corporate-grey-500)',
};

const leftStyles: StyleObject = {
	transition: '0.5s',
	height: '100%',
	width: 'calc(var(--epods--corporateheader-root-x-padding) + 75px)',
	backgroundColor: 'var(--epods--color-corporate-red)',
};

const scrolledLeftStyles: StyleObject = {
	transition: '0.5s',
	height: '100%',
	backgroundColor: 'var(--epods--color-corporate-red)',
	width: 'calc(var(--epods--corporateheader-root-x-padding) + 52px)',
};

const CorporateHeaderRootBorderBottom: React.FC<BorderBottomProps> = ({ isScrolled }) => {
	const [css] = useStyletron();

	return (
		<div className={css({ ...rootStyles })}>
			<div className={css({ ...(isScrolled ? scrolledLeftStyles : leftStyles) })}></div>
			<div className={css({ ...rightStyles })}></div>
		</div>
	);
};

export default CorporateHeaderRootBorderBottom;
