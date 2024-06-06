import React from 'react';
import { CirclePicker, SketchPicker } from 'react-color';
import { useStyletron } from 'styletron-react';
import { Button } from '../../../Button';

// Must be HEX colors because of the react-color lib
const colorPickerColors = [
    '#BE0F05', '#C62828', '#BF360C', '#E64A19', '#F57F17', '#FDD835', '#FFEE58', '#43A047',
    '#006064', '#0097A7', '#26C6DA', '#2196F3', '#64B5F6', '#BBDEFB', '#673AB7', '#311B92',
    '#CE93D8', '#BA68C8', '#AD1457', '#F06292', '#FCE4EC', '#795548', '#BCAAA4', '#E0E0E0',
    '#546E7A', '#424242', '#0B0C0C',
];

interface ColorSelectorProps {
    setIsColorPickerVisible: (value: React.SetStateAction<boolean>) => void;
    setIsSliderColorPickerVisible: (value: React.SetStateAction<boolean>) => void;
    handleCreateTagClick: () => void;
    isSliderColorPickerVisible: boolean;
    colorPickerColor?: string;
    handleSelectedColor?: (color: { hex: React.SetStateAction<string> }, event: any) => void;
    handleSketchPickerClick?: () => void;
}

interface ColorCircleProps {
    color?: string;
}

interface ColorPickerWrapperProps {
    colorPickerColor?: string;
    handleSelectedColor?: (color: { hex: React.SetStateAction<string> }, event: any) => void;
    handleSketchPickerClick?: () => void;
}

const ColorCircle: React.FC<ColorCircleProps> = ({ color }) => {
    const [css] = useStyletron();
    return (
        <span
            className={css({
                height: '24px',
                width: '24px',
                borderRadius: '12px',
                display: 'inline-block',
                marginRight: 'var(--epods--space-inset-s)',
                backgroundColor: color || 'transparent',
            })}
        ></span>
    );
};

const ColorPickerWrapper: React.FC<ColorPickerWrapperProps> = ({
    colorPickerColor,
    handleSelectedColor,
    handleSketchPickerClick,
}) => {
    const [css] = useStyletron();
    return (
        <div className={`colorPickerWrapper ${css({ display: 'block !important' })}`}>
            <CirclePicker
                width="100%"
                circleSize={23}
                circleSpacing={7}
                color={colorPickerColor}
                colors={colorPickerColors}
                onChangeComplete={handleSelectedColor}
            />
            <div
                className={css({
                    display: 'flex',
                    justifyContent: 'right',
                    alignItems: 'center',
                    marginTop: 'var(--epods--space-inset-s)',
                })}
            >
                <ColorCircle color={colorPickerColor} />
                <Button
                    iconBefore="add"
                    theme="tertiary"
                    shape="pill"
                    onClick={handleSketchPickerClick}
                >
                    {''}
                </Button>
            </div>
        </div>
    );
};

export const ColorSelector: React.FC<ColorSelectorProps> = ({
    setIsColorPickerVisible,
    setIsSliderColorPickerVisible,
    handleCreateTagClick,
    isSliderColorPickerVisible,
    colorPickerColor,
    handleSelectedColor,
    handleSketchPickerClick,
}) => {
    return (
        <div className={`createTagContainer background`}>
            <ColorPickerWrapper
                colorPickerColor={colorPickerColor}
                handleSelectedColor={handleSelectedColor}
                handleSketchPickerClick={handleSketchPickerClick}
            />
            {isSliderColorPickerVisible && (
                <div className="colorPickerPopover">
                    <div className="cover" onClick={() => setIsSliderColorPickerVisible(false)} />
                    <SketchPicker color={colorPickerColor} onChange={handleSelectedColor} />
                </div>
            )}
            <div className="buttonsWrapper">
                <Button theme="secondary" onClick={() => setIsColorPickerVisible(false)}>
                    Cancel
                </Button>
                <Button onClick={handleCreateTagClick}>Create</Button>
            </div>
        </div>
    );
};
