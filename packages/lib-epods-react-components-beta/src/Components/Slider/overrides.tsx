import React from 'react';
import {
	sliderBaseStyle,
	sliderThumbStyleD,
	sliderThumbStyle,
	sliderThumbValueStyle,
	sliderThumbInnerStyle,
	sliderThumbCircle,
} from './styles';

export const overrides = (props: any) => {
    return {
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
            : ({ $value }: any) => (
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
            props: {
                tabIndex: 0,
                id: props.id,
                'aria-label': props['aria-label']
            }
        },
    }
}