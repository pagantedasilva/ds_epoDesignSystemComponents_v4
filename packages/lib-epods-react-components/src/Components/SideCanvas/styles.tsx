import { useStyletron } from 'styletron-react';

interface SideCanvasStylesProps {
  isOpen: boolean;
  backdrop: boolean;
  shadow: boolean;
  asOverlay: boolean;
  anchorPosition: 'left' | 'right' | 'top' | 'bottom';
  width: string;
  height?: string;
  fullHeight: boolean;
}

export const useSideCanvasStyles = ({
  isOpen,
  backdrop,
  shadow,
  asOverlay,
  anchorPosition,
  width,
  height,
  fullHeight
}: SideCanvasStylesProps) => {
  const [css] = useStyletron();

  const sideCanvasStyle = css({
    position: asOverlay ? 'fixed' : 'absolute',
    top: 0,
    bottom: 0,
    [anchorPosition]: 0,
    width,
    height: fullHeight ? '100vh' : height || 'auto',
    background: 'var(--epods--color-grey-0)',
    zIndex: 'var(--epods--zindex-off-canvas)',
    boxShadow: shadow ? '0px 0px 10px rgba(0, 0, 0, 0.1)' : 'none',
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