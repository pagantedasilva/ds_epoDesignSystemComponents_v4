import React, { useState, useEffect } from 'react';
import { ContextMenu, ContextMenuTrigger, SubMenu, MenuItem } from 'react-contextmenu';
import { CirclePicker, SketchPicker } from 'react-color';
import { useStyletron } from '../../Themes';
import { List } from '../List';
import { MIcon } from '../Icon';
import { Input } from '../Input';
import { Button } from '../Button';
import { MenuItemProps } from './types';

export const ContextMenuView = (props: any) => {
	return <ContextMenu {...props} />;
};

export const ContextMenuListView = (props: any) => {
	const { children, items } = props;
	return (
		<ContextMenu {...props}>
			{items && <List {...props} />}
			{children}
		</ContextMenu>
	);
};

export const ContextMenuTriggerView = (props: any) => {
	return <ContextMenuTrigger {...props} />;
};

export const MenuItemView = (props: MenuItemProps) => {
	const { children, ...rest } = props;

	return (
		<MenuItem {...rest}>
			<div className="menu-item-text">{children}</div>
		</MenuItem>
	);
};

export const SubMenuView: typeof SubMenu = SubMenu;

export const LabelView = (props: any) => {
	const { children, icon, tagColor, submenu } = props;
	return (
		<div style={{ display: 'flex' }}>
			<div
				style={{
					flexShrink: 0,
					marginRight: 'var(--epods--space-inset-s)',
					display: 'flex',
					alignItems: 'center',
				}}
			>
				{tagColor ? <MIcon icon={icon} color={tagColor} /> : <MIcon icon={icon} />}
			</div>
			<div
				style={{
					flex: '1 1 auto',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
				}}
			>
				{children}
			</div>
			{submenu && (
				<div
					style={{
						flexShrink: 0,
						marginLeft: 'var(--epods--space-inset-s)',
						display: 'flex',
						alignItems: 'center',
					}}
				>
					<MIcon icon="navigate_next" />
				</div>
			)}
		</div>
	);
};

export const SplitSubMenuView = (props: any) => {
	const { attributes, data, disabled, preventClose, onClick, title, children } = props;
	return (
		<div className="react-contextmenu-splitmenu">
			<MenuItemView
				attributes={attributes}
				disabled={disabled}
				preventClose={preventClose}
				data={data}
				onClick={onClick}
			>
				{title}
			</MenuItemView>
			<SubMenuView title={<MIcon icon="navigate_next" />}>{children}</SubMenuView>
		</div>
	);
};

export const TagSubMenuView = (props: any) => {
	const [css]: any = useStyletron();
	const { tags, onClick, onCreateTag } = props;
	const [searchValue, setSearchValue] = useState('');
	const [hasFocus, setFocus] = useState(false);
	const [isColorPickerVisible, setIsColorPickerVisible] = useState(false);
	const [isSliderColorPickerVisible, setIsSliderColorPickerVisible] = useState(false);
	const [colorPickerColor, setColorPickerColor] = useState('');
	const [randomTagColor, setRandomTagColor] = useState(`#${Math.floor(Math.random() * 16777215).toString(16)}`);
	const lowercasedFilter = searchValue.toLowerCase();
	const filteredTags = tags.filter((item: { [x: string]: string }): any => {
		return Object.keys(item).some(key => item[key].toLowerCase().includes(lowercasedFilter));
	});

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
			<SubMenuView
				title={
					<LabelView icon="tag" submenu>
						Tag
					</LabelView>
				}
			>
				<div className="tagmenu">
					<Input
						value={searchValue}
						placeholder="Search tag"
						clearable
						onChange={(e: any) => setSearchValue(e.target.value)}
						onFocus={() => setFocus(true)}
					/>
					<div className="tagsContainer">
						{filteredTags && filteredTags.length > 0 ? (
							filteredTags.map((tag: { color: string; name: string }): any => {
								return (
									<MenuItemView data={tags} onClick={onClick}>
										<LabelView icon="tag" tagColor={tag.color}>
											{tag.name}
										</LabelView>
									</MenuItemView>
								);
							})
						) : (
							<div className="noTagContainer">
								<div>No tag found</div>
								<div>Create a new tag</div>
							</div>
						)}
					</div>
					{!isColorPickerVisible && hasFocus && searchValue !== '' && (
						<div className="createTagContainer">
							<div className="createFromMarkerLabel">Create tag from marker</div>
							<div className="createFromMarkerLink" onClick={() => setIsColorPickerVisible(true)}>
								<MIcon icon="tag" color={randomTagColor} />
								<span>Automated</span>
							</div>
						</div>
					)}
					{isColorPickerVisible && hasFocus && searchValue !== '' && (
						<div className="createTagContainer">
							<div className="colorPickerWrapper">
								<CirclePicker
									width="100%"
									circleSize={23}
									circleSpacing={7}
									color={colorPickerColor}
									colors={colorPickerColors}
									onChangeComplete={handleSelectedColor}
								/>
								<Button
									iconBefore="add"
									theme="tertiary"
									shape="pill"
									className="customColorPickerButton"
									onClick={handleSketchPickerClick}
								/>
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
			</SubMenuView>
		</div>
	);
};
