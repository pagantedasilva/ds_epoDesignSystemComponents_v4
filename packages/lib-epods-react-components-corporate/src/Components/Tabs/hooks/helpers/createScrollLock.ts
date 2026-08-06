export const createScrollLock = (container: HTMLElement) => {
  let lockedLeft: number | null = null;
  let lockedTop: number | null = null;

  const onScroll = () => {
    if (lockedLeft === null && lockedTop === null) return;
    if (lockedLeft !== null && container.scrollLeft !== lockedLeft) {
      container.scrollLeft = lockedLeft;
    }
    if (lockedTop !== null && container.scrollTop !== lockedTop) {
      container.scrollTop = lockedTop;
    }
  };

  const release = () => {
    lockedLeft = null;
    lockedTop = null;
  };

  const lockToCurrent = () => {
    lockedLeft = container.scrollLeft;
    lockedTop = container.scrollTop;
  };

  container.addEventListener('scroll', onScroll);
  container.addEventListener('wheel', release, { passive: true });
  container.addEventListener('touchstart', release, { passive: true });
  container.addEventListener('pointerdown', release);

  const cleanup = () => {
    container.removeEventListener('scroll', onScroll);
    container.removeEventListener('wheel', release);
    container.removeEventListener('touchstart', release);
    container.removeEventListener('pointerdown', release);
  };

  return { lockToCurrent, release, cleanup };
};
