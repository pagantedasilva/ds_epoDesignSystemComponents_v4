import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect } from 'react';
import CorporateHeaderNavigationItemTab from '../../logics/NavigationItemTab';
import { tabSectionRootStyles } from './styles';
import { CorporateHeaderNavigationItemProps, CorporateHeaderStandardProps } from '../../types';
import { CorporateHeaderContext } from '../..';

export const CorporateHeaderTabSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		if (!context) {
			throw new Error('CorporateHeaderTabSection must be used within a CorporateHeader');
		}

		useEffect(() => {
			context.setLevel1Items(children);
		}, [children, context]);

		return (
			<div
				className={`${className} ${css({ ...tabSectionRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				{React.Children.map(children, child => {
					if (React.isValidElement<CorporateHeaderNavigationItemProps>(child)) {
						return <CorporateHeaderNavigationItemTab originalProps={child.props} />;
					}
					return child;
				})}
			</div>
		);
	},
);
