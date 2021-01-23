import React from 'react';
import { Slider as SliderBW } from 'baseui/slider';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import {
	sliderBaseStyle,
	sliderThumbStyleD,
	sliderThumbStyle,
	sliderThumbValueStyle,
	sliderThumbInnerStyle,
	sliderThumbCircle,
} from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;
const SliderComponent = (props: any) => {
	return (
		<ThemeProvider theme={Theme}>
			<div className={props.spacing}>
				<SliderBW
					{...props}
					disabled={props.disabled || props.allowed === false}
					overrides={{
						Tick: {
							style: sliderBaseStyle,
						},
						InnerThumb: {
							style: sliderThumbInnerStyle,
							component:
								props.sliderType &&
								(({ $value, $thumbIndex }: any) => (
									<React.Fragment>{$value[$thumbIndex]}</React.Fragment>
								)),
						},
						ThumbValue: props.sliderType
							? () => null
							: props.value[1]
							? { style: sliderBaseStyle }
							: ({ $value }) => (
									<div
										style={{
											...sliderBaseStyle,
											...sliderThumbValueStyle,
										}}
									>
										{$value}
									</div>
							  ),
						Thumb: {
							style:
								props.sliderType === 'circle'
									? sliderThumbCircle
									: props.value[1]
									? { style: sliderBaseStyle, ...sliderThumbStyleD }
									: sliderThumbStyle,
						},
					}}
				/>
			</div>
		</ThemeProvider>
	);
};

const View = (props: EpoType) => {
	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && props.allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<SliderComponent {...props} />
					</StyletronProvider>
				)
			) : props.displayMode === 1 && props.allowed === false ? null : (
				<SliderComponent {...props} />
			)}
		</>
	);
};

export default View;
