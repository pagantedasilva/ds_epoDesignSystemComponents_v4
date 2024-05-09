import React, { ForwardedRef } from 'react';
import { rootStyles, contentRootStyles, tagRootStyles, buttonMenuRootStyles } from './styles';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../Button';
import { InsertPhotoOutline } from "@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline";


export const ContentCard = React.forwardRef((props: any, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, theme = 'default', overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<div {...rest} ref={ref} className={`${className || ''} ${css({
			...rootStyles,
			...overrides?.style
		})}`}>
			{/* {children} */}
			
			<ContentCardTag>Page</ContentCardTag>
			<ContentCardButtonMenu>
				<Button theme="secondary" iconAfter="zoom_in" aria-label="action_name" onlyIcon shape="pill"/>
				<Button theme="secondary" iconAfter="more_horiz" aria-label="action_name" onlyIcon shape="pill"/>
			</ContentCardButtonMenu>
			<div className={css({
				height: '216px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#E9EEF1'
			})}>
				<InsertPhotoOutline color='#BABEC1' size="180px"/>
			</div>
			<ContentCardContent>
				<div>Info Section</div>
				<div>Body Title</div>
				<div>Body Text</div>
				<div>Tag section</div>
				<div>Footer</div>
			</ContentCardContent>

		</div>
	);

});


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