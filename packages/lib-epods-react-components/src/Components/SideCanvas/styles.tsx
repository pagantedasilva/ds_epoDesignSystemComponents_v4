import { useStyletron } from 'styletron-react';

interface SideCanvasStylesProps {
  isOpen: boolean;
  backdrop: boolean;
  shadow: boolean;
  asOverlay: boolean;
  anchorPosition: 'left' | 'right' | 'top' | 'bottom';
  width?: string;
  height?: string;
  fullHeight: boolean;
  offset?: string;
}

export const useSideCanvasStyles = ({
  isOpen,
  backdrop,
  shadow,
  asOverlay,
  anchorPosition,
  width,
  height,
  offset,
  fullHeight,
}: SideCanvasStylesProps) => {
  const [css] = useStyletron();

  const sideCanvasStyle = css({
    position: asOverlay ? 'fixed' : 'absolute',
    top: 0,
    paddingTop: offset || 0,
    bottom: 0,
    [anchorPosition]: 0,
    width: width || 'var(--epods--side-canvas-width)',
    height: fullHeight ? '100vh' : height || 'auto',
    background: 'var(--epods--color-grey-0)',
    zIndex: 'var(--epods--zindex-off-canvas)',
    boxShadow: shadow ? 'var(--epods--box-shadow-forth-left)' : 'none',
    display: isOpen ? 'block' : 'none',
  });

  const backdropStyle = css({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.5,
    background: 'var(--epods--color-bg-backdrop)',
    zIndex: 'var(--epods--zindex-modal-backdrop)',
    display: backdrop && isOpen ? 'block' : 'none',
  });

  return { sideCanvasStyle, backdropStyle };
};
