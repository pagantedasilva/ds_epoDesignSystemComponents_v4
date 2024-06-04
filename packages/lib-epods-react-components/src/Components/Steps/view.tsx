import React, { useEffect } from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import { StepBullet, StepText, LinkingLine } from './styles';
import { MIcon } from '../Icon';
import { Steps } from 'primereact/steps';
import meta from '../../meta-data.json';

import './styles.css';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { testId = 'epo-step', variant = 'square-number', icon, readOnly, ...rest } = props;
	// const cssVersion = `epo-stepper-${meta.version}`;

	const [activeIndex, setActiveIndex] = React.useState(2);

	useEffect(() => { console.log(`Cambió a ${activeIndex}`) }, [activeIndex]);

	const items = [
		{
			label: 'Personal',
			template: (item) => itemRenderer(item, 0)
		}, {
			label: 'Seat',
			template: (item) => itemRenderer(item, 1)
		}, {
			label: 'Payment',
			template: (item) => itemRenderer(item, 2)
		}, {
			label: 'Confirmation',
			template: (item) => itemRenderer(item, 3)
		}];

	const itemRenderer = (item, itemIndex) => {
		const position = (activeIndex === itemIndex) ? 'active' : (activeIndex < itemIndex) ? 'next' : 'previous';
		const isFinal = itemIndex === items.length - 1;

		return (
			<div onClick={() => { setActiveIndex(itemIndex) }} >
				<LinkingLine $position={position} $isFinal={isFinal} $itemIndex={itemIndex} $shape={variant}></LinkingLine>
				<StepBullet $shape={variant} $position={position}>
					{!variant?.includes('icon') ? (itemIndex + 1) : (
						<MIcon
							icon={icon}
							size="24px"
							style={{ color: position === 'next' && 'var(--epods--color-bluegrey-800)' }}
						></MIcon>)}
				</StepBullet>
				<StepText $position={position}>{item.label}</StepText>

			</div>
		);
	};




	return (
		<div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
			<Steps
				ref={ref}
				model={items}
				readOnly={readOnly}
				{...getBaseCustomProps(props)}
				{...rest}
			/>
		</div>
	);
});
