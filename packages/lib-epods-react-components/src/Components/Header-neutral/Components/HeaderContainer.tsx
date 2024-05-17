import React from 'react';

import * as meta from '../../../meta-data.json';

import { useStyletron } from '../../../Themes';
import { headerRootStyles } from '../styles';
import { IDummyProps } from '../types';

const HeaderContainer = ({ className, children, backgroundColor, zIndex, size = 'default', ...rest }: IDummyProps) => {
	const [css]: any = useStyletron();

	let cssClass = css(headerRootStyles({ backgroundColor, zIndex, size }));
	if (className) {
		cssClass = css(headerRootStyles({ backgroundColor, zIndex, size })) + ' ' + className;
	}

	return (
		<header data-epo={`epo-header-neutral-${meta.version}`} data-header-epo="header-right-container" className={cssClass} {...rest}>
			{children}
		</header>
	);
};

export default HeaderContainer;