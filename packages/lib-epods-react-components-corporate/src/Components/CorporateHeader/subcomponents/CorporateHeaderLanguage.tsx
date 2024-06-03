import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderStandardProps, MenuItemProps } from '../types';
import { Button } from '../../Button';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { hideInMenuStyles } from '../styles';

const rootStyles = {};

type CorporateHeaderLanguageProps = CorporateHeaderStandardProps & MenuItemProps;

export const CorporateHeaderLanguage = React.forwardRef(
	(props: CorporateHeaderLanguageProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, hideInMenu, ...rest } = props;
		const [css] = useStyletron();
		// const context = useContext(CorporateHeaderContext);

		// if (!context) {
		// 	throw new Error('CorporateHeaderButtonSection must be used within a CorporateHeader');
		// }

		// const { setIsOpened } = context;

		return (
			<div
				className={`${className} ${css({
					...rootStyles,
					...overrides?.style,
					...(hideInMenu && hideInMenuStyles),
				})}`}
				{...rest}
				ref={ref}
			>
				<Button theme="minimal" onlyIcon iconBefore="language" />
			</div>
		);
	},
);
