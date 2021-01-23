import React from 'react';

import { ThemeProvider } from 'baseui';
import { Tag, VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';

import { Provider as StyletronProvider } from 'styletron-react';

import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles } from './styles';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = Omit<IDummyProps, 'color'> & withPermissionsProps;

const View = (props: EpoType) => {
	const { allowed, displayMode, kind = 'neutral', ...rest } = props;

	const TagComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				{props.allowed === false && displayMode && displayMode > 1 && props.denied ? (
					props.denied
				) : (
					<Tag
						{...rest}
						variant={props.variant}
						onActionClick={allowed === false ? undefined : props.onActionClick}
						onClick={allowed === false ? undefined : props.onClick}
						disabled={allowed === false || props.disabled === true}
						closeable={props.displayMode === 1 && allowed === false ? false : props.closeable}
						kind={kind}
						title={props.title}
						overrides={{
							Root: {
								style: ({ $variant }) => {
									tagDefaultStyles;
									if ($variant === VARIANT.outlined) {
										return { ...tagDefaultStyles, ...tagOutlinedStyles };
									} else return tagDefaultStyles;
								},
								props: {
									'data-qa': props.dataQA,
									className: props.spacing,
								},
							},
							Action: {
								style: tagActionStyles,
							},
							ActionIcon: {
								component: () => (
									<Delete
										color={
											props.variant === 'solid'
												? Theme.colors.white
												: props.disabled === true
												? Theme.colors.tagNeutralFontDisabled
												: Theme.colors.tagNeutralLightFont
										}
									/>
								),
							},
						}}
					>
						{props.children}
					</Tag>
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
