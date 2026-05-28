import React, { useState, useMemo, useRef } from 'react';

import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { IconButton } from '../IconButton';
import { MenuColumn, MegaMenuItem, MegaMenuItemLabel, MegaMenuBackButton, MobileMegaMenu } from './Components';

import { type TMegaMenuProps, TMegaMenuItem } from './types';

import { getDeepLevel } from './utils';
import {
  inFocusStyle,
  level3ContainerStyle,
  rootMenuBackgroundContainer,
  level1ByColumnTypeContainerStyle,
  level2ContainerStyle,
  parentStyle,
  headerDesktopStyling,
  DesktopBreakpointWrapper,
  closeButtonStyles,
  MENU_COLUMN_MAX_WIDTH,
} from './styles';

const MegaMenuComponent: React.FC<TMegaMenuProps> = (props) => {
  const {
    headingContainerClassname = '',
    heading,
    containerClassname = '',
    inFocusClassname = '',
    inFocusContainer,
    level1ContainerClassname = '',
    level2ContainerClassname = '',
    level3ContainerClassname = '',
    items,
    onClose,
  } = props;

  const [css] = useStyletron();

  const [level1] = useState(items);
  const [level2, setLevel2] = useState([]);
  const [level3, setLevel3] = useState([]);
  const [selected, setSelected] = useState({ level1: null, level2: null });
  const level1Ref = useRef<{ focusFirst: () => void; focusSelected: () => void }>(null);
  const level2Ref = useRef<{ focusFirst: () => void; focusSelected: () => void }>(null);
  const level3Ref = useRef<{ focusFirst: () => void; focusSelected: () => void }>(null);

  const defaultLayoutColumnType = 1;

  const layoutColumnsType =
    useMemo(() => {
      return getDeepLevel(items);
    }, []) || defaultLayoutColumnType;

  const handleLevel1Click = (item) => {
    setSelected({ level1: item.id, level2: null });
    setLevel2(item.subItems || []);
    setLevel3([]);
  };

  const handleLevel2Click = (item) => {
    setSelected((prev) => ({ ...prev, level2: item.id }));
    setLevel3(item.subItems || []);
  };

  const isLevel2Enabled = level2.length > 0;
  const isLevel3Enabled = level3.length > 0;

  return (
    <>
      <DesktopBreakpointWrapper>
        <div className={css(rootMenuBackgroundContainer(isLevel3Enabled))}>
          <div className={`${css(parentStyle)} ${containerClassname}`}>
            <div className={`${css(level1ByColumnTypeContainerStyle(layoutColumnsType))}`}>
              <div className="d-flex flex-column">
                <div className={`${level1ContainerClassname}`}>
                  {heading && (
                    <div className={headingContainerClassname}>
                      <div className={`${css(headerDesktopStyling)}`}>{heading}</div>
                    </div>
                  )}
                  <MenuColumn
                    ref={level1Ref}
                    items={level1}
                    onItemClick={handleLevel1Click}
                    selectedId={selected.level1}
                    className={css({ maxWidth: '495px' })}
                    onEscape={onClose}
                    onMoveRight={(item) => {
                      setSelected({ level1: item.id, level2: null });
                      setLevel2(item.subItems || []);
                      setLevel3([]);
                      setTimeout(() => level2Ref.current?.focusFirst(), 0);
                    }}
                  />
                </div>
              </div>
            </div>
            {level2.length === 0 && level3.length === 0 && (
              <div className={`${css(inFocusStyle)}`}>
                <div className={`${inFocusClassname}`}>{inFocusContainer}</div>
              </div>
            )}
            {isLevel2Enabled && (
              <div
                className={`${css(level2ContainerStyle(layoutColumnsType, isLevel3Enabled))} ${level2ContainerClassname}`}
              >
                <MenuColumn
                  ref={level2Ref}
                  items={level2}
                  onItemClick={handleLevel2Click}
                  selectedId={selected.level2}
                  className={css({ maxWidth: MENU_COLUMN_MAX_WIDTH })}
                  onMoveLeft={() => {
                    setLevel2([]);
                    setLevel3([]);
                    level1Ref.current?.focusSelected();
                  }}
                  onMoveRight={(item) => {
                    setSelected((prev) => ({ ...prev, level2: item.id }));
                    setLevel3(item.subItems || []);
                    setTimeout(() => level3Ref.current?.focusFirst(), 0);
                  }}
                />
              </div>
            )}
            {isLevel3Enabled && (
              <div className={`${css(level3ContainerStyle)} ${level3ContainerClassname}`}>
                <MenuColumn
                  ref={level3Ref}
                  items={level3}
                  className={css({ maxWidth: MENU_COLUMN_MAX_WIDTH })}
                  onMoveLeft={() => {
                    setLevel3([]);
                    level2Ref.current?.focusSelected();
                  }}
                />
              </div>
            )}
            <IconButton onClick={onClose} icon="close" theme="minimal" className={css(closeButtonStyles)} />
          </div>
        </div>
      </DesktopBreakpointWrapper>
    </>
  );
};

export const MegaMenu = React.memo(MegaMenuComponent);
export { MenuColumn, MegaMenuItem, MegaMenuItemLabel, MegaMenuBackButton, MobileMegaMenu };
export { type TMegaMenuProps };
export { type TMegaMenuItem };
