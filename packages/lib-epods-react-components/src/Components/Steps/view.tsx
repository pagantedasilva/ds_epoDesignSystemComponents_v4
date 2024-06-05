import React, { useEffect } from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import { StepBullet, StepText, LinkingLine } from './styles';
import { MIcon } from '../Icon';
import { Steps } from 'primereact/steps';
import meta from '../../meta-data.json';

import './styles.css';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const {
		testId = 'epo-step',
		variant = 'square-number',
		itemsIcons,
		itemsLabels,
		defaultIcon,
		defaultLabels = 'Label 1, Label 2, Label 3, Label 4',
		customLabels = 'Label 1, Label 2, Label 3, Label 4',
		customIcons = 'mode_edit, mode_edit, mode_edit, mode_edit',
		readOnly,
		...rest } = props;
	// const cssVersion = `epo-stepper-${meta.version}`;

	const defaultLabelsArray: string[] = defaultLabels.split(', ');
	const customIconsArray: string[] = customIcons ? customIcons.split(', ') : [];
	const customLabelsArray: string[] = customLabels ? customLabels.split(', ') : [];

	const stepsNumber: number = customIconsArray.length > 0 ? customLabelsArray.length : 4;

	const [activeIndex, setActiveIndex] = React.useState(2);

	useEffect(() => { console.log(`Cambió a ${activeIndex}`) }, [activeIndex]);

	const items: any[] = [];
	for (let i = 0; i < stepsNumber; i++) {
		items.push({
			icon: customIconsArray.length > 0 ? customIconsArray[i] : defaultIcon,
			label: customIconsArray.length > 0 ? customLabelsArray[i] : defaultLabelsArray[i],
			template: (item) => itemRenderer(item, i)
		})
	}
	console.log({ items });

	// const items = [
	// 	{
	// 		icon: itemsIcons && itemsIcons[0] ? itemsIcons[0] : commonIcon,
	// 		label: itemsLabels ? itemsLabels[0] : '',
	// 		template: (item) => itemRenderer(item, 0)
	// 	}, {
	// 		icon: itemsIcons && itemsIcons[1] ? itemsIcons[1] : commonIcon,
	// 		label: itemsLabels ? itemsLabels[1] : '',
	// 		template: (item) => itemRenderer(item, 1)
	// 	}, {
	// 		icon: itemsIcons && itemsIcons[2] ? itemsIcons[2] : commonIcon,
	// 		label: itemsLabels ? itemsLabels[2] : '',
	// 		template: (item) => itemRenderer(item, 2)
	// 	}, {
	// 		icon: itemsIcons && itemsIcons[3] ? itemsIcons[3] : commonIcon,
	// 		label: itemsLabels ? itemsLabels[3] : '',
	// 		template: (item) => itemRenderer(item, 3)
	// 	}];

	const itemRenderer = (item, itemIndex) => {
		const position = (activeIndex === itemIndex) ? 'active' : (activeIndex < itemIndex) ? 'next' : 'previous';
		const isFinal = itemIndex === items.length - 1;

		return (
			<div onClick={() => { setActiveIndex(itemIndex) }} >
				<LinkingLine $position={position} $isFinal={isFinal} $itemIndex={itemIndex} $shape={variant}></LinkingLine>
				<StepBullet $shape={variant} $position={position}>
					{!variant?.includes('icon') ? (itemIndex + 1) : (
						<MIcon
							icon={item.icon}
							size="24px"
							style={{ color: position === 'next' && 'var(--epods--color-bluegrey-800)' }}
						></MIcon>)}
				</StepBullet>
				<StepText $position={position}>{item.label}</StepText>

			</div>
		);
	};

	return (
		<Steps
			ref={ref}
			model={items}
			readOnly={readOnly}
			{...getBaseCustomProps(props)}
			{...rest}
		/>
	);
});
