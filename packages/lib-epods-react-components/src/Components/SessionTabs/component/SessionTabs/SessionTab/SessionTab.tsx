import React, { useEffect, useState, useMemo } from 'react';
import { useStyletron } from 'baseui';

interface SessionTabProps {
  isActive: boolean;
  isDisabled: boolean;
  isDragging: boolean;
  onClick: (e) => void;
  children: JSX.Element | JSX.Element[];
  edit: boolean;
  phantom?: boolean;
  className?: any;
  isDragOverlay: boolean;
}

const WIDTH_AUTO_CSS = 'width: auto;';
export const SessionTab = React.forwardRef<HTMLDivElement, SessionTabProps>((props, ref: any) => {
  const [css, theme] = useStyletron();
  const { isActive, isDisabled, isDragging, onClick, edit, phantom, children, className, isDragOverlay } = props;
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

  const cursor = useMemo(() => {
    if (isDisabled) {
      return 'not-allowed';
    } else if (!edit && !isDragging) {
      return 'grab';
    } else if (!edit && isDragging) {
      return 'grabbing';
    }
    return 'default';
  }, [isDisabled, edit, isDragging]);

  return (
    <div
      onClick={onClick}
      className={css({
        opacity: isDragging && !isDragOverlay ? 0 : undefined,
        boxShadow: isDragOverlay ? 'inset 0px 0px 0px 2px var(--ck-color-focus-border) !important' : undefined,
        backgroundColor: isActive && !phantom ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg)',
        color: isActive
          ? 'var(--epods--color-text-primary-action)'
          : isDisabled
            ? 'var(--epods--color-text-tab-disabled) !important'
            : 'var(--epods--color-text-secondary)',
        cursor: cursor,
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        minWidth: '0',
        position: 'relative',
        borderTop: isActive && !phantom ? '2px solid var(--epods--color-bg-primary)' : '2px solid transparent',
        borderRight: phantom ? 'none' : '1px solid var(--epods--color-bg-secondary)',
        borderLeft: phantom ? 'none' : '1px solid var(--epods--color-bg-secondary)',
        width: 'auto',
        ':hover': {
          backgroundColor: isDisabled
            ? 'var(--epods--color-bg)'
            : !phantom
              ? 'var(--epods--color-bg-secondary)'
              : 'transparent',
          color: !phantom ? 'var(--epods--color-text-secondary)' : 'var(--epods--color-bluegrey-900)',
        },
        paddingLeft: theme.sizing.scale300,
        paddingRight: theme.sizing.scale300,
        zIndex: edit ? '1' : undefined,
        ...className,
        ':after': {
          content: '""',
          display: 'block',
          maxHeight: '25px',
          height: '2px',
          minWidth: '20px',
          maxWidth: 'calc(100% - 30px)',
          width: '100%',
          position: 'absolute',
          backgroundColor: phantom && isActive ? 'var(--epods--color-bg-primary)' : '',
          left: '50%',
          transform: 'translate(-50%, 50%)',
          bottom: '1px',
        },
      })}
      ref={ref}
      data-testid="session-tabs-tab"
    >
      {children}
    </div>
  );
});
