import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';

import { BorderBottomProps } from '../../types';
import {
	rootStyles,
	rootWrapperStyles,
	leftFillerStyles,
	scrolledLeftStyles,
	leftStyles,
	rightStyles,
	rightFillerStyles,
} from './styles';

const CorporateHeaderRootBorderBottom: React.FC<BorderBottomProps> = ({ isScrolled }) => {
	const [css] = useStyletron();

	return (
		<div className={css({ ...rootWrapperStyles })}>
			<div className={css({ ...leftFillerStyles })}></div>
			<div className={css({ ...rootStyles })}>
				<div className={css({ ...(isScrolled ? scrolledLeftStyles : leftStyles) })}></div>
				<div className={css({ ...rightStyles })}></div>
			</div>
			<div className={css({ ...rightFillerStyles })}></div>
		</div>
	);
};

export default CorporateHeaderRootBorderBottom;
