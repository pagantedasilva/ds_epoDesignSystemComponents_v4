import React, { ForwardedRef } from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

import {
	buttonMenuRootStyles,
	contentRootStyles,
	footerRootStyles,
	informationRootStyles,
	keyPointsRootStyles,
	noMediaRootStyles,
	overlayDividerRootStyles,
	overlayRootStyles,
	overlayTextRootStyles,
	overlayTitleRootStyles,
	rootStyles,
	tagRootStyles,
	tagSectionRootStyles,
	textRootStyles,
	titleRootStyles,
} from './styles';
import { ContentCardSubcomponentProps } from './types';

const createContentCardSubcomponent = (styles: object, elementType = 'div') => {
	return React.forwardRef((props: ContentCardSubcomponentProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const Element = elementType;

		return (
			<Element className={`${css({ ...styles, ...overrides?.style })} ${className || ''} `} {...rest} ref={ref}>
				{children}
			</Element>
		);
	});
};

export const ContentCard = createContentCardSubcomponent(rootStyles);
export const ContentCardNoMedia = createContentCardSubcomponent(noMediaRootStyles);
export const ContentCardTag = createContentCardSubcomponent(tagRootStyles);
export const ContentCardButtonMenu = createContentCardSubcomponent(buttonMenuRootStyles);
export const ContentCardContent = createContentCardSubcomponent(contentRootStyles);
export const ContentCardInformation = createContentCardSubcomponent(informationRootStyles);
export const ContentCardTitle = createContentCardSubcomponent(titleRootStyles, 'h5');
export const ContentCardKeyPoints = createContentCardSubcomponent(keyPointsRootStyles);
export const ContentCardText = createContentCardSubcomponent(textRootStyles, 'p');
export const ContentCardTagSection = createContentCardSubcomponent(tagSectionRootStyles);
export const ContentCardFooter = createContentCardSubcomponent(footerRootStyles);
export const ContentCardOverlay = createContentCardSubcomponent(overlayRootStyles);
export const ContentCardOverlayTitle = createContentCardSubcomponent(overlayTitleRootStyles);
export const ContentCardOverlayDivider = createContentCardSubcomponent(overlayDividerRootStyles);
export const ContentCardOverlayText = createContentCardSubcomponent(overlayTextRootStyles, 'h5');
