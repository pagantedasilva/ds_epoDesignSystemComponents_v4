import React, { useEffect, useState } from 'react';
import { CirclePicker, SketchPicker } from 'react-color';
import { styled, useStyletron } from '../../Themes';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Input } from '../Input';
import { BasicItem } from '../List';
import { labelContentStyles, labelIconStyles, labelSubmenuIconStyles } from './styles';
export * from './src/hooks/useContextMenu';
export * from './src/components/ContextMenu';
export * from './src/components/ContextMenuItem';
export * from './src/types';

export const ContextFooter = styled('div', () => {
    return {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 'var(--epods--space-inset-m)',
        padding: 'var(--epods--space-inset-s)',
        width: '100%',
    };
});

// TODO: ColorSelector needs to be a standalone component
// Must be HEX colors because of the react-color lib
const colorPickerColors = [
    '#BE0F05',
    '#C62828',
    '#BF360C',
    '#E64A19',
    '#F57F17',
    '#FDD835',
    '#FFEE58',
    '#43A047',
    '#006064',
    '#0097A7',
    '#26C6DA',
    '#2196F3',
    '#64B5F6',
    '#BBDEFB',
    '#673AB7',
    '#311B92',
    '#CE93D8',
    '#BA68C8',
    '#AD1457',
    '#F06292',
    '#FCE4EC',
    '#795548',
    '#BCAAA4',
    '#E0E0E0',
    '#546E7A',
    '#424242',
    '#0B0C0C',
];

export const LabelView = (props: any) => {
    const { children, icon, tagColor, submenu } = props;
    const [css]: any = useStyletron();
    return (
        <div style={{ display: 'flex' }}>
            <div className={css(labelIconStyles())}>
                {tagColor ? <MIcon icon={icon} color={tagColor} /> : <MIcon icon={icon} />}
            </div>
            <div className={css(labelContentStyles())}>{children}</div>
            {submenu && (
                <div className={css(labelSubmenuIconStyles())}>
                    <MIcon icon="navigate_next" />
                </div>
            )}
        </div>
    );
};

export const TagSubMenu = (props: any) => {
    const { tags = [], onClick, onCreateTag } = props;
    const [searchValue, setSearchValue] = useState('');
    const [hasFocus, setFocus] = useState(false);
    const [isColorPickerVisible, setIsColorPickerVisible] = useState(false);
    const [isSliderColorPickerVisible, setIsSliderColorPickerVisible] = useState(false);
    const [colorPickerColor, setColorPickerColor] = useState('');
    const [randomTagColor] = useState(`#${Math.floor(Math.random() * 16777215).toString(16)}`);
    const lowercasedFilter = searchValue.toLowerCase();
    const [css] = useStyletron();
    const filteredTags = tags.filter((item: { [x: string]: string }): any => {
        return Object.keys(item).some(key => item[key].toLowerCase().includes(lowercasedFilter));
    });

    const handleSelectedColor = (color: { hex: React.SetStateAction<string> }, event: any) => {
        setColorPickerColor(color.hex);
    };

    const handleSketchPickerClick = () => {
        setIsSliderColorPickerVisible(!isSliderColorPickerVisible);
    };

    const resetForm = () => {
        setSearchValue('');
        setIsColorPickerVisible(false);
        setColorPickerColor('');
    };

    const handleCreateTagClick = () => {
        if (colorPickerColor !== '') {
            onCreateTag(searchValue, colorPickerColor);
            resetForm();
        }
    };

    useEffect(() => {
        if (searchValue === '') {
            resetForm();
        }
    }, [searchValue]);

    return (
        <div className="react-contextmenu-tagmenu">
            <div className={`tagmenu ${css({ width: '280px' })}`}>
                <div className="inputWrapper">
                    <Input
                        value={searchValue}
                        placeholder="Search tag"
                        clearable
                        onChange={(e: any) => setSearchValue(e.target.value)}
                        onFocus={() => setFocus(true)}
                        autoFocus
                    />
                </div>
                {filteredTags && filteredTags.length > 0 ? (
                    <div className="tagsContainer">
                        {filteredTags.map((tag: { color: string; name: string }, _key: any): any => {
                            return (
                                <BasicItem key={_key}
                                    label={<LabelView icon="tag" tagColor={tag.color}>
                                        {tag.name}
                                    </LabelView>}
                                    onClick={(e: any) => onClick && onClick(e, tag)}
                                />
                            );
                        })}
                    </div>
                ) : (
                        <div className="noTagContainer">
                            <div>No tag found</div>
                            <div>Create a new tag</div>
                        </div>
                    )}
                {!isColorPickerVisible && hasFocus && searchValue !== '' && (
                    <div className={`createTagContainer background`}>
                        <div className="createFromMarkerLabel">Create tag from marker</div>
                        <div className="createFromMarkerLink" onClick={() => setIsColorPickerVisible(true)}>
                            <MIcon icon="tag" color={randomTagColor} />
                            <span>Automated</span>
                        </div>
                    </div>
                )}
                {isColorPickerVisible && hasFocus && searchValue !== '' && (
                    <div className={`createTagContainer background`}>
                        <div className={`colorPickerWrapper ${css({ display: 'block !important' })}`}>
                            <CirclePicker
                                width="100%"
                                circleSize={23}
                                circleSpacing={7}
                                color={colorPickerColor}
                                colors={colorPickerColors}
                                onChangeComplete={handleSelectedColor}
                            />
                            <div className={css({
                                display: 'flex',
                                justifyContent: 'right',
                                alignItems: 'center',
                                marginTop: 'var(--epods--space-inset-s)'
                            })}>
                                <span
                                    className={css({
                                        height: '24px',
                                        width: '24px',
                                        borderRadius: '12px',
                                        display: 'inline-block',
                                        marginRight: 'var(--epods--space-inset-s)',
                                        backgroundColor: colorPickerColor || 'transparent',
                                    })}></span>
                                <Button
                                    iconBefore="add"
                                    theme="tertiary"
                                    shape="pill"
                                    // className="customColorPickerButton"
                                    onClick={handleSketchPickerClick}
                                />
                            </div>
                        </div>
                        {isSliderColorPickerVisible ? (
                            <div className="colorPickerPopover">
                                <div className="cover" onClick={() => setIsSliderColorPickerVisible(false)} />
                                <SketchPicker color={colorPickerColor} onChange={handleSelectedColor} />
                            </div>
                        ) : null}
                        <div className="buttonsWrapper">
                            <Button theme="secondary" onClick={() => setIsColorPickerVisible(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleCreateTagClick}>Create</Button>
                        </div>
                    </div>
                )}
            </div>
        </div >
    );
};