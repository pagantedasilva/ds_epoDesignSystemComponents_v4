// @ts-nocheck
import { css, jsx } from '@emotion/react';
import React, { useEffect, useState } from 'react';
import './SessionTab.scss';

const activeTabCss = css`
  background-color: var(--epods--color-bluegrey-50);
  border-top: 3px solid var(--epods--color-blue-a-100);
`;

// make menu invisible
const closedTabCss = css`
  > .react-contextmenu {
    opacity: 0 !important;
  }
`;

interface SessionTabProps {
  isActive: boolean;
  isOpen: boolean;
  onClick: () => void;
  children: JSX.Element | JSX.Element[];
  edit: boolean;
}

const WIDTH_AUTO_CSS = 'width: auto;';
const SessionTab = React.forwardRef<HTMLDivElement, SessionTabProps>((props, ref) => {
  const { isActive, onClick, edit } = props;
  const [data, setData] = useState({
    width: 0,
    widthCss: WIDTH_AUTO_CSS,
  });
  useEffect(() => {
    if (edit) {
      if (data.widthCss === WIDTH_AUTO_CSS) {
        setData((prevState) => {
          return {
            ...prevState,
            widthCss: `width: ${prevState.width}px`,
          };
        });
      }
    } else {
      const curWidth = ref.current.offsetWidth;
      if (curWidth !== data.width || data.widthCss !== WIDTH_AUTO_CSS) {
        setData((prevState) => {
          return {
            width: curWidth,
            widthCss: WIDTH_AUTO_CSS,
          };
        });
      }
    }
  });

  const widthCss = css`
    ${edit && data.widthCss === WIDTH_AUTO_CSS ? `width: ${data.width}px` : data.widthCss}
  `;
  return (
    <div
      onClick={onClick}
      // css={
      //   isActive
      //     ? [tabCss, activeTabCss, widthCss, !props.isOpen ? closedTabCss : {}]
      //     : [tabCss, widthCss]
      // }
      className={`tabCss ${isActive ? "activeTabCss" : ""}`}
      ref={ref}
      data-testid="session-tabs-tab"
    >
      {props.children}
    </div>
  );
});

export default SessionTab;
