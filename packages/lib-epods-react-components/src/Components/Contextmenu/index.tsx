import React, { FC, useEffect, useState } from 'react';
import { styled, useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { Input } from '../Input';
import { ColorSelector } from './src/components/ColorSelector';
import { labelContentStyles, labelIconStyles, labelSubmenuIconStyles } from './styles';
import { LabelViewProps, TagSubMenuProps } from './types';
import { Item } from '../ItemList';
export * from './src/components/ContextMenu';
export * from './src/components/ContextMenuItem';
export * from './src/hooks/useContextMenu';
export * from './types';

export const ContextFooter = styled('div', () => ({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  marginTop: 'var(--epods--space-inset-m)',
  padding: 'var(--epods--space-inset-s)',
  width: '100%',
}));

export const LabelView: FC<LabelViewProps> = ({ children, icon, tagColor, submenu }) => {
  const [css] = useStyletron();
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

export const TagSubMenu: FC<TagSubMenuProps> = ({ tags = [], onClick, onCreateTag }) => {
  const [searchValue, setSearchValue] = useState('');
  const [hasFocus, setFocus] = useState(false);
  const [isColorPickerVisible, setIsColorPickerVisible] = useState(false);
  const [isSliderColorPickerVisible, setIsSliderColorPickerVisible] = useState(false);
  const [colorPickerColor, setColorPickerColor] = useState('');
  const [randomTagColor] = useState(`#${Math.floor(Math.random() * 16777215).toString(16)}`);
  const lowercasedFilter = searchValue.toLowerCase();
  const [css] = useStyletron();

  const filteredTags = tags.filter((item) =>
    Object.keys(item).some((key) => item[key].toLowerCase().includes(lowercasedFilter))
  );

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
    if (colorPickerColor !== '' && onCreateTag) {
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
        {filteredTags.length > 0 ? (
          <div className="tagsContainer">
            {filteredTags.map((tag, index) => (
              <Item
                key={index}
                id={tag.name}
                label={
                  <LabelView icon="tag" tagColor={tag.color}>
                    {tag.name}
                  </LabelView>
                }
                mainButtonProps={{
                  onClick: (e) => {
                    onClick && onClick(e, tag);
                  },
                }}
              />
            ))}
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
          <ColorSelector
            setIsColorPickerVisible={setIsColorPickerVisible}
            setIsSliderColorPickerVisible={setIsSliderColorPickerVisible}
            handleCreateTagClick={handleCreateTagClick}
            isSliderColorPickerVisible={isSliderColorPickerVisible}
            colorPickerColor={colorPickerColor}
            handleSelectedColor={handleSelectedColor}
            handleSketchPickerClick={handleSketchPickerClick}
          />
        )}
      </div>
    </div>
  );
};
