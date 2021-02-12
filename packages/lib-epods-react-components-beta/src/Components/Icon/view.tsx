import React from 'react';
import { ICONS } from './svg';
import { IIconSVG } from './types';
import { useStyletron } from 'baseui';

export const Icon = (props: IIconSVG) => {
	const { size = '20px', color = 'var(--epods--color-brand-grey)' } = props;
	const [css] = useStyletron();
	const styles = {
		svg: {
			display: 'inline-block',
			verticalAlign: props.for == 'checkboxInset' ? 'top' : 'middle',
			transform: 'rotate(180deg) scaleX(-1)',
			minWidth: size,
			minHeight: size,
			width: size,
			height: size,
		},
		path: {
			fill: color,
		},
	};

	const nonMaterialIcons = ['settings', 'filter', 'expand', 'collapsed'];
	const viewBoxSize = nonMaterialIcons.includes(props.icon) ? '75 0 850 850' : '0 0 500 500';

	return (
		<svg className={css(styles.svg)} viewBox={viewBoxSize}>
			<path className={css(styles.path)} d={ICONS[props.icon]}></path>
		</svg>
	);
};
