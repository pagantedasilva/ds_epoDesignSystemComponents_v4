import React, { useEffect } from 'react';
import { ISmartProps } from './types';
import { View } from './view';

type EpoType = ISmartProps;

export const ButtonGroup = (props: EpoType) => {
	const { onClick, selected, ...rest } = props;
	const [radioSelected, setRadioSelected] = React.useState(props.selected || []);
	const [checkboxSelected, setCheckboxSelected] = React.useState((props.selected as number[]) || []);

	const onRadioClickHandler = (event: Event, index: number) => {
		setRadioSelected(index as any);
		props.onClick && props.onClick(event, index);
	};

	const onCheckboxClickHandler = (event: Event, index: number) => {
		if (!checkboxSelected.includes(index)) {
			setCheckboxSelected([...checkboxSelected, index]);
		} else {
			setCheckboxSelected(checkboxSelected.filter(value => value !== index));
		}
		props.onClick && props.onClick(event, index);
	};

	useEffect(() => {
		if (props.mode === 'checkbox') {
			setCheckboxSelected(props.selected as any);
		} else {
			setRadioSelected(props.selected as any);
		}
	}, [props.selected, props.mode]);

	if (props.mode === 'radio') {
		return (
			<View
				{...rest}
				selected={radioSelected}
				onClick={(event: any, index: number) => onRadioClickHandler(event, index)}
			/>
		);
	}

	if (props.mode === 'checkbox') {
		return (
			<View
				{...rest}
				selected={checkboxSelected}
				onClick={(event: any, index: number) => onCheckboxClickHandler(event, index)}
			/>
		);
	}

	return <View {...props} />;
};
