import React, { useEffect, useState } from 'react';
import { useStyletron } from 'styletron-react';

interface SessionTabProps {
  isActive: boolean;
  isDisabled: boolean;
  isOpen: boolean;
  onClick: () => void;
  children: JSX.Element | JSX.Element[];
  edit: boolean;
}

const WIDTH_AUTO_CSS = 'width: auto;';
const SessionTab = React.forwardRef<HTMLDivElement, SessionTabProps>((props, ref: any) => {
  const [css] = useStyletron();
  const { isActive, isDisabled, onClick, edit } = props;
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

  return (
    <div
      onClick={onClick}
      className={css(
        {
          backgroundColor: isActive ? "var(--epods--color-bg-toggle-active)" : "var(--epods--color-bg)",
          color: isActive ? "var(--epods--color-text-primary-action)" : isDisabled ? "var(--epods--color-text-tab-disabled)" : "var(--epods--color-text-secondary)",
          fontWeight: "600",
          cursor: isDisabled ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          minWidth: "0",
          position: "relative",
          borderTop: isActive ? "3px solid var(--epods--color-bg-primary)" : "3px solid transparent",
          borderRight: "1px solid var(--epods--color-bluegrey-100)",
          width: "auto",
          ":hover": {
              backgroundColor: isDisabled ? "transparent" : "var(--epods--color-bg-secondary)",
          }
      }
      )}
      ref={ref}
      data-testid="session-tabs-tab"
    >
      {props.children}
    </div>
  );
});

export default SessionTab;
