/* TODO: */ /* eslint-disable jsx-a11y/no-noninteractive-tabindex */
import React from 'react';

import { Tag as TagBW } from 'baseui/tag';

import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/';

import {
	tagBaseStyle,
	tagTextStyle,
	tagActionStyle,
	tagIStyle,
	tagWithoutBorder,
	tagNumberRStyle,
	tagNumberGStyle,
	tagNumTextStyle,
} from './styles';
import { IDummyProps } from './types';
import { Tooltip } from '../tooltip';
import { Icon } from '../icon';
import { withPermissionsProps } from '../../hoc';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const { overrides, children, allowed, displayMode, denied, ...rest } = props;

	const TagComponent = () => {
		let isNumber: boolean;
		if (props.engine) {
			isNumber = props.text
				? Number.isInteger(parseInt(props.text)) === false
				: Number.isInteger(parseInt(props.children.props.children[0])) === false;
		} else {
			isNumber = Number.isInteger(parseInt(props.children)) === false;
		}

		const textStyle = isNumber ? tagTextStyle : tagNumTextStyle;

		return (
			<ThemeProvider theme={Theme}>
				{!props.tooltip && (
					<TagBW
						{...rest}
						onActionClick={allowed === false ? undefined : props.onActionClick}
						onClick={allowed === false ? undefined : props.onActionClick}
						disabled={allowed === false}
						closeable={props.displayMode === 1 && allowed === false ? false : props.closeable}
						kind="neutral"
						overrides={{
							Root: {
								style: isNumber
									? props.type === 'light'
										? tagWithoutBorder(props.closeable, props.type)
										: tagBaseStyle(props.closeable, props.type)
									: props.numberGreen
									? tagNumberGStyle
									: tagNumberRStyle,
							},
							Text: {
								style: {
									...textStyle,
									...{ alignSelf: 'baseline' },
								},
							},
							Action: {
								style: tagActionStyle(props.type),
							},
							ActionIcon: {
								style: tagIStyle,
								component: () => (
									<Icon
										icon="close"
										for="tag"
										color={props.type !== 'outlined' && props.type !== 'light' ? 'white' : 'black'}
									/>
								),
							},
						}}
					>
						{props.text ? props.text : props.children}
					</TagBW>
				)}
				{props.tooltip && (
					<TagBW
						{...rest}
						onActionClick={allowed === false ? undefined : props.onActionClick}
						onClick={allowed === false ? undefined : props.onActionClick}
						disabled={allowed === false}
						closeable={props.displayMode === 1 && allowed === false ? false : props.closeable}
						kind="neutral"
						overrides={{
							Root: {
								style: props.numberRed
									? tagNumberRStyle
									: props.numberGreen
									? tagNumberGStyle
									: props.type === 'light'
									? tagWithoutBorder(props.closeable, props.type)
									: tagBaseStyle(props.closeable, props.type),
							},
							Text: {
								style: props.numberRed
									? tagNumTextStyle
									: props.numberGreen
									? tagNumTextStyle
									: tagTextStyle,
							},
							Action: {
								style: tagActionStyle(props.type),
							},
							ActionIcon: {
								style: tagIStyle,
								component: () => <Icon icon="close" for="tag" />,
							},
						}}
					>
						<Tooltip {...props.tooltip}>
							<span tabIndex={0}> {props.text ? props.text : props.children}</span>
						</Tooltip>
					</TagBW>
				)}
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<TagComponent />
				</StyletronProvider>
			) : (
				<TagComponent />
			)}
		</>
	);
};

export default View;
