import React from 'react';

export const SidebarContext = React.createContext({
  isCollapsed: false,
});

export function useDidUpdateEffect(fn: Function, inputs: Array<any>) {
  const didMountRef = React.useRef(false);

  React.useEffect(() => {
    if (didMountRef.current) fn();
    else didMountRef.current = true;
  }, [fn]);
}

export const cloneWithProp = (child: React.ReactElement<any, string | React.JSXElementConstructor<any>>, prop: any) =>
  React.cloneElement(child, { ...prop });
