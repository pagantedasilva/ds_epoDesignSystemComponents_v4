import { useLayoutEffect, useState } from 'react';

type Dimensions = { left: number; width: number };

export const useActiveTab = ({ ref }: { ref: React.RefObject<HTMLDivElement> }) => {
  const [dimensions, setDimensions] = useState<Dimensions>({ left: 0, width: 0 });
  const [highlightVisible, setHighlightVisible] = useState(true);

  useLayoutEffect(() => {
    const highlightElement = ref.current;

    const tabList = highlightElement?.parentElement;
    if (!highlightElement || !tabList) return;

    const update = () => {
      setHighlightVisible(true);

      const activeTab = tabList.querySelector<HTMLElement>("button[role='tab'][aria-selected='true']");
      if (!activeTab) {
        setHighlightVisible(false);
        return;
      }

      setDimensions({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
      });
    };

    update();

    const mutationObserver = new MutationObserver(update);
    mutationObserver.observe(tabList, {
      attributes: true,
      attributeFilter: ['aria-selected'],
      childList: true,
      subtree: true,
    });

    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(tabList);

    return () => {
      mutationObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [ref]);

  return { dimensions, highlightVisible };
};
