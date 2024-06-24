import React from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import { StepBullet, StepText, LinkingLine, Hovering } from './styles';
import { MIcon } from '../Icon';
import { Steps } from 'primereact/steps';
import meta from '../../meta-data.json';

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
		model = [],
		activeIndex = 0,
		setActiveIndex,
		...rest } = props;

	const [newItems, setItems] = React.useState<any>(model || []);

	const defaultLabelsArray: string[] = defaultLabels.split(', ');
	const customIconsArray: string[] = customIcons ? customIcons.split(', ') : [];
	const customLabelsArray: string[] = customLabels ? customLabels.split(', ') : [];
	const stepsNumber: number = customIconsArray.length > 0 ? customLabelsArray.length : 4;

	React.useEffect(() => {
		setItems(props?.model?.map((item, index) => {
			if (item.template) {
				return item
			}
			return { ...item, template: itemRenderer(item, index) }
		}))
	}, [model, variant, activeIndex, readOnly])

	const itemRenderer = (item, itemIndex) => {
		const position = (activeIndex === itemIndex) ? 'active' : (activeIndex < itemIndex) ? 'next' : 'previous';
		const isFinal = itemIndex === model.length - 1;

		return (
			<div
			>
				<LinkingLine $position={position} $isFinal={isFinal} $itemIndex={itemIndex} $shape={variant}></LinkingLine>
				<Hovering
					$position={position}
					$readOnly={!!readOnly}
					onClick={() => { if (readOnly === false) { setActiveIndex(itemIndex) } }}>
					<StepBullet
						$shape={variant}
						$position={position}
						$readOnly={!!readOnly}
					>
						{(variant?.includes('icon') && item.icon) ? (
							<MIcon
								icon={item.icon}
								size="24px"
								style={{ color: position === 'next' && 'var(--epods--color-bluegrey-800)' }}
							></MIcon>) : (itemIndex + 1)}
					</StepBullet>
					<StepText $position={position} $readOnly={!!readOnly}>{item.label}</StepText>
				</Hovering>
			</div>
		);
	};

	return (
		<>
			<Steps
				data-testid={testId}
				activeIndex={2}
				ref={ref}
				model={newItems}
				readOnly={readOnly}
				{...getBaseCustomProps(props)}
				{...rest}
			/>
		</>);

});
