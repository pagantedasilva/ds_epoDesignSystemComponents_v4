import React, { forwardRef, useEffect, useState } from 'react';
import { Button } from '../../../Components/Button/index';
//import './styles.scss';
import { useStyletron } from '../../../Themes/index';
import {
  contentStyles,
  sidebarDesktopStyles,
  sidebarMobileStyles,
  sideContentContainerStyles,
  sideContentInnerStyles,
  sideContentStyles,
} from './styles';
import { IDummyProps } from './types';
import { EPOLogoBase64, Header } from '../../../Components/Header/index';

export const View = forwardRef<HTMLDivElement, IDummyProps>((props, ref) => {
  const { sideBarContent, primaryContent, secondaryContent } = props;
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [showSideContent, setShowSideContent] = useState<boolean>(false);

  const toggleSidebar = () => setShowSidebar((prev) => !prev);

  const [css] = useStyletron();

  useEffect(() => {
    if (props.changeContent === 'content') {
      setShowSideContent(false);
    } else {
      setShowSideContent(true);
    }
  }, [props.changeContent]);

  return (
    <>
      <style>{`html body {margin: 0 !important; padding: 0 !important;}`}</style>
      <div ref={ref} className="responsiveLayout d-flex flex-column vh-100 bg text-primary">
        <Header
          appName={props.headerTitle}
          // customGlobalMenu={
          //   <Button
          //     theme="toggle-phantom"
          //     iconBefore="menu"
          //     onClick={toggleSidebar}
          //     className="mx-s2"
          //     focusInset
          //     isSelected={showSidebar}
          //   />
          // }
          logo={EPOLogoBase64}
        />
        <div className="my-layout flex-grow-1 d-flex flex-row flex-nowrap overflow-hidden bg-light position-relative">
          {showSidebar && (
            <>
              <div
                className={`${css(
                  sidebarDesktopStyles()
                )} p-m sidebar h-100 bg-light border-right border-light scrollable-y`}
              >
                {sideBarContent}
              </div>
              <div
                className={`${css(
                  sidebarMobileStyles()
                )} p-m hidden-sidebar position-absolute h-100 bg-light border-right border-light scrollable-y`}
              >
                {sideBarContent}
              </div>
            </>
          )}
          <div className={`${css(contentStyles(showSideContent))} p-m content flex-fill bg scrollable-y`}>
            {primaryContent}
          </div>
          <div className={`${css(sideContentContainerStyles(showSideContent))} flex-grow-1 scrollable-y`}>
            <div className={`${css(sideContentStyles())} side-content flex-fill bg-light`}>
              <div className={`${css(sideContentInnerStyles())} p-m side-content-inner mx-auto`}>
                {secondaryContent}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
});
