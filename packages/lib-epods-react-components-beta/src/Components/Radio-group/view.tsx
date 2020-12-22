import React from 'react';
import { RadioGroup } from 'baseui/radio';
import { BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Radio } from '../Radio';
import { RadioGroupRoot } from './styles';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType & IOpenInterface) => {
	const { displayMode, allowed, disabled, onChange, value, name, items, ...rest } = props;

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function(key) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return displayMode === 1 && allowed === false ? null : (
		<BaseProvider theme={Theme}>
			<div className={props.spacing}>
				<RadioGroup
					disabled={disabled || allowed === false}
					onChange={onChange}
					value={value}
					name={name}
					{...rest}
					overrides={{
						RadioGroupRoot: {
							style: RadioGroupRoot(props),
							props: {
								className: props.className || props.spacing,
								'data-epo': 'epo-radio-group',
								key: props.key,
								ref: props.ref,
								...dataProps,
								...dataAria,
								id: props.id,
							},
						},
					}}
				>
					{items &&
						items.map((item: any, _index: number) => ( //TODO: review 'any' type
							<Radio key={_index} {...item}>
								{item.label}
							</Radio>
						))}
					<legend>{props.legend}</legend>
					{props.children}
				</RadioGroup>
			</div>
		</BaseProvider>
	);
};

export default View;
