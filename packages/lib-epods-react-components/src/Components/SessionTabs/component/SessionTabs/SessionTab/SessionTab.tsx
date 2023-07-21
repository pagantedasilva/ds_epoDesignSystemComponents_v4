// @ts-nocheck
import { css, jsx } from '@emotion/react';
import React, { useEffect, useState } from 'react';
import './SessionTab.scss';

// const tabCss = css`
//   background-color: var(--epods--color-grey-0);
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   flex-direction: row;
//   min-width: 0;
//   position: relative;
//   border-top: 3px solid transparent;
//   border-right: 1px solid var(--epods--color-bluegrey-100);

//   &:hover {
//     background-color: var(--epods--color-bluegrey-100);

//     i {
//       opacity: 1;
//     }
//   }

//   .react-contextmenu-item {
//     background: transparent;
//     border: 1px solid transparent;
//     font-size: var(--epods--font-size-p);

//     .material-icons {
//       font-size: var(--epods--font-size-p);
//       vertical-align: middle;
//     }

//     &:hover {
//       border: 1px solid var(--epods--color-grey-950);

//       &.react-contextmenu-submenu {
//         border: 1px solid transparent;
//       }
//     }
//   }

//   .react-contextmenu-item {
//     line-height: 28px;
//   }

//   .react-contextmenu-item--divider {
//     &:hover {
//       border: 1px solid transparent;
//       border-bottom: 1px solid rgba(0, 0, 0, 0.15);
//     }

//     border-bottom: 1px solid rgba(0, 0, 0, 0.15);
//   }

//   .react-contextmenu > .react-contextmenu-item > div > div {
//     //all the labels and icons should be in the middle
//     > span,
//     > i {
//       vertical-align: middle;
//     }
//   }

//   .react-contextmenu > .react-contextmenu-submenu {
//     overflow: unset;
//     //2nd level menu
//     > .react-contextmenu.react-contextmenu--submenu-events {
//       overflow-y: auto;
//       overflow-x: hidden;
//       max-height: 780px;
//       top: 0 !important;
//       bottom: unset !important;
//       width: unset;
//       min-width: 22.8rem;
//       max-width: unset;
//       .epo-icons {
//         color: var(--epods--color-bluegrey-500);
//       }

//       > .react-contextmenu-item > .react-contextmenu-item {
//         padding-left: 0;
//       }

//       //3rd level menu
//       > .react-contextmenu-submenu {
//         overflow: unset;

//         > .react-contextmenu {
//           padding: var(--epods--space-inset-m);
//           position: fixed !important;
//           left: 0;
//           z-index: 1001;
//           white-space: normal;
//           overflow-y: auto;
//           word-break: break-word;
//           min-width: 34rem;
//         }
//       }
//     }
//   }
// `;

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
