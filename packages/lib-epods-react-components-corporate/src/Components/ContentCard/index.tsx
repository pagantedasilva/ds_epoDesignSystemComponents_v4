import React, { ForwardedRef } from 'react';
import { rootStyles, contentRootStyles, noMediaRootStyles, tagRootStyles, buttonMenuRootStyles, informationRootStyles, titleRootStyles, keyPointsRootStyles, textRootStyles, tagSectionRootStyles, footerRootStyles, overlayRootStyles, overlayTitleRootStyles, overlayDividerRootStyles, overlayTextRootStyles } from './styles';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../Button';
import { InsertPhotoOutline } from "@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline";
import { ThumbUp } from "@epo/epods-react-components/lib/Icons/ThumbUp";
import { DotView } from "@epo/epods-react-components/lib/Icons/DotView";
import { LocationOn } from "@epo/epods-react-components/lib/Icons/LocationOn";
import { Tag } from '../Tag';


export const ContentCard = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, theme = 'default', overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<div {...rest} ref={ref} className={`${className || ''} ${css({
			...rootStyles,
			...overrides?.style
		})}`}>
			{children}
		</div>
	);

});


export const ContentCardNoMedia = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...noMediaRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardTag = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...tagRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardButtonMenu = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...buttonMenuRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardContent = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...contentRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardInformation = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...informationRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardTitle = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();
	
	return (<h5 className={`${className || ''} ${css({...titleRootStyles})}`} {...rest} ref={ref}>
		{children}
	</h5>)
})

export const ContentCardKeyPoints = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...keyPointsRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardText = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<p className={`${className || ''} ${css({...textRootStyles})} c6`} {...rest} ref={ref}>
		{children}
	</p>)
})

export const ContentCardTagSection = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...tagSectionRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardFooter = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...footerRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardOverlay = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...overlayRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardOverlayTitle = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...overlayTitleRootStyles})}`} {...rest} ref={ref}>
		{children}
	</div>)
})

export const ContentCardOverlayDivider = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<div className={`${className || ''} ${css({...overlayDividerRootStyles})}`} {...rest} ref={ref}>
	</div>)
})

export const ContentCardOverlayText = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, ...rest } = props
	const [css] = useStyletron();

	return (<h5 className={`${className || ''} ${css({...overlayTextRootStyles})}`} {...rest} ref={ref}>
		{children}
	</h5>)
})