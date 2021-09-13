import React, { useState } from 'react';
import { IDummyProps } from '../types';

const SelectComponent = require('baseui/select/select-component').default;
const MultiValue = require('baseui/select/multi-value').default;
const SingleValue = require('baseui/select/value').default;

/**
 * Used to use the expected ref - to be removed when we update bseui library
 * @param refs
 */
function useCombinedRefs(...refs: any) {
  const targetRef = React.useRef(null);

  React.useEffect(() => {
    refs.forEach((ref: any) => {
      if (!ref) return;

      if (typeof ref === 'function') {
        ref(targetRef.current);
      } else {
        ref.current = targetRef.current;
      }
    });
  }, [refs]);

  return targetRef;
}

const containsNode = (parent: HTMLElement, child: HTMLElement) => {
  return child && parent && parent.contains(child);
};

export const BaseUISelect = React.forwardRef((props: IDummyProps, ref: any) => {
  const innerRef = ref?.current;
  const combinedRef = useCombinedRefs(ref, innerRef);

  React.useEffect(() => {
    const localRef: any = combinedRef.current;
    if (localRef) {
      localRef.handleClickOutside = function(event: MouseEvent) {
        const target = event.composedPath()[0];
        if (localRef.justSelected) {
          localRef.justSelected = false;
          return;
        }
        if (containsNode(localRef.dropdown.current, target as HTMLElement)) {
          return;
        }

        const isFocused = localRef.state.isFocused || localRef.state.isPseudoFocused;
        if (isFocused && !containsNode(localRef.anchor.current, target as HTMLElement)) {
          localRef.handleBlur(event);
        }
      };
    }
  }, [combinedRef]);

  return (
    <SelectComponent
      ref={combinedRef}
      valueComponent={props.multi ? MultiValue : SingleValue}
      {...props}
    />
  );
});