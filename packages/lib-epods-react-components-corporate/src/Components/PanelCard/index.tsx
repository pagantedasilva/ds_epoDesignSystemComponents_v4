import React from 'react';
import { Card } from '../Card';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

export type PanelCardProps = {
	children?: React.ReactNode;
	theme?: 'default' | 'info';
	header?;
	headerIcon?;
	footer?;
} & React.ComponentPropsWithRef<'div'>;

export const PanelCard = React.forwardRef((props: any, ref) => {
	const { children, className, theme = 'default', header, headerIcon, footer, ...rest } = props;
    const [css] = useStyletron();

	const _theme = theme == 'default' ? {backgroundColor: "var(--epods--color-bg-light)"} : {backgroundColor: "var(--epods--color-bg-info)"}

	return (
		<div {...rest} ref={ref} className={`${className || ''} ${css({..._theme})} rounded p-m border`}>
			{(header || headerIcon) && (
				<div className={`d-flex pb-m border-bottom mb-m align-items-center ${css({
					gap: "var(--epods--space-inset-m)"
				})}`}>
					<MIcon icon={headerIcon} color="var(--epods--color-corporate-blue-500)" />
					<h4 className='m-0'>{header}</h4>
				</div>
			)}
			{children}
			{footer && <div className="d-flex pt-m border-top mt-m">{footer}</div>}
		</div>
	);
});

export const PanelCardFooter = React.forwardRef((props: any, ref) => {
	const {children, ...rest} = props
	return (<div className="d-flex pt-m border-top mt-m" {...rest}>
		{children}
	</div>)
})



export const PanelCardFooter = React.forwardRef((props: any, ref) => {
	const {children, ...rest} = props
	return (<div className="d-flex pt-m border-top mt-m" {...rest}>
		{children}
	</div>)
})


