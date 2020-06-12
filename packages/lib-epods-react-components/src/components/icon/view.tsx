import React from 'react';
import { ICONS } from './svg';
import { IIconSVG } from './types';

export const Icon = (props: IIconSVG) => {
	const { size = '20', color = '#333' } = props;
	const styles = {
		svg: {
			display: 'inline-block',
			verticalAlign: 'middle',
			transform: 'rotate(180deg) scaleX(-1)',
		},
		path: {
			fill: color,
		},
	};

	const nonMaterialIcons = ['settings', 'filter', 'expand', 'collapsed'];
	const viewBoxSize = nonMaterialIcons.includes(props.icon) ? '75 0 850 850' : '0 0 500 500';

	return (
		<svg style={styles.svg} width={`${size}px`} height={`${size}px`} viewBox={viewBoxSize}>
			<path style={styles.path} d={ICONS[props.icon]}></path>
		</svg>
	);
};
