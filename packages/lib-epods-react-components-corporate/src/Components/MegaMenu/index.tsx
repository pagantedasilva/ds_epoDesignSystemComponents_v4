import React, { useState, useMemo } from 'react';

import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { MenuColumn, MegaMenuItem, MegaMenuItemLabel, MegaMenuBackButton, MobileMegaMenu } from './Components';

import { type TMegaMenuProps, TMegaMenuItem } from './types';

import { getDeepLevel } from './utils';
import {
  childStyle,
  inFocusStyle,
  level1Style,
  level2Style,
  level3SpaceStyle,
  parentStyle,
  headerDesktopStyling,
  DesktopBreakpointWrapper,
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
  } = props;

  const [css] = useStyletron();

  const [level1] = useState(items);
  const [level2, setLevel2] = useState([]);
  const [level3, setLevel3] = useState([]);
  const [, setSelected] = useState({ level1: null, level2: null });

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

  const level1ByColumnTypeContainerStyle = css({
    ...level1Style,
    flex: layoutColumnsType === 3 ? '0 0 30%' : '0 0 40%',
  });

  const level2ContainerStyle = css({
    ...level2Style,
    ...childStyle,
    flex: layoutColumnsType === 3 && isLevel3Enabled ? '0 0 25%' : 1,
  });

  const level3ContainerStyle = css({ ...childStyle, ...level3SpaceStyle });

  const containerStyle = css({ ...parentStyle });
  const headerDesktopStyles = css({ ...headerDesktopStyling });
  const inFocusContainerStyle = css({ ...inFocusStyle });

  return (
    <>
      <DesktopBreakpointWrapper>
        <div className={`${containerStyle} ${containerClassname}`}>
          <div className={`${level1ByColumnTypeContainerStyle}`}>
            <div className="d-flex flex-column">
              <div className={`${level1ContainerClassname}`}>
                {heading && (
                  <div className={headingContainerClassname}>
                    <div className={`${headerDesktopStyles}`}>{heading}</div>
                  </div>
                )}
                <MenuColumn items={level1} onItemClick={handleLevel1Click} />
              </div>
            </div>
          </div>
          {level2.length === 0 && level3.length === 0 && (
            <div className={`${inFocusContainerStyle}`}>
              <div className={`${inFocusClassname}`}>{inFocusContainer}</div>
            </div>
          )}
          {isLevel2Enabled && (
            <div className={`${level2ContainerStyle} ${level2ContainerClassname}`}>
              <MenuColumn items={level2} onItemClick={handleLevel2Click} />
            </div>
          )}
          {isLevel3Enabled && (
            <div className={`${level3ContainerStyle} ${level3ContainerClassname}`}>
              <MenuColumn items={level3} />
            </div>
          )}
        </div>
      </DesktopBreakpointWrapper>
    </>
  );
};

export const MegaMenu = React.memo(MegaMenuComponent);
export { MenuColumn, MegaMenuItem, MegaMenuItemLabel, MegaMenuBackButton, MobileMegaMenu };
export { type TMegaMenuProps };
export { type TMegaMenuItem };
