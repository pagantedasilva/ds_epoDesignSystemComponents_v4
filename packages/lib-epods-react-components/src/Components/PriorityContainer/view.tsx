import * as React from 'react';
import debounce from 'lodash.debounce';

import { Div } from './Components/Div';
import { useToggleDropdownButton, useResizeObserver } from './Hooks';
import { PriorityContainerProps, PriorityContainerState } from './types';
import { reducer } from './utils';
import { useStyletron } from '../../Themes';
import { itemStyle, mainStyle, rootStyle } from './styles';

export const PriorityContainerView: React.FC<PriorityContainerProps> = (props) => {
  const outerNav = React.useRef<HTMLDivElement>(null);
  const nav = React.useRef<HTMLDivElement>(null);
  const items = React.useRef(new Map<number, HTMLDivElement>()).current;
  const [css] = useStyletron();

  const initialState: PriorityContainerState = {
    children: props.children as React.ReactElement[],
    dropdownItems: [],
    lastItemWidth: [],
  };
  const [state, dispatch] = React.useReducer(reducer, initialState);

  const outerNavWidth = useResizeObserver(outerNav);

  React.useEffect(() => {
    doesItFit();
  }, [state.children, state.dropdownItems, outerNavWidth]);

  const doesItFit = debounce(() => {
    if (nav.current && outerNav.current) {
      const outerWidth = outerNav.current.offsetWidth;
      const totalWidth = nav.current.offsetWidth;

      if (state.children.length > 0 && totalWidth > outerWidth) {
        moveItemToList();
      } else if (
        state.dropdownItems.length > 0 &&
        outerWidth >
        totalWidth +
        state.lastItemWidth[state.lastItemWidth.length - 1] +
        (props.offset || 0)
      ) {
        moveItemToNav();
      }
    }
  }, props.debounce);

  const moveItemToList = () => {
    dispatch({
      type: 'move',
      payload: {
        lastItem: items.get(state.children.length - 1),
      },
    });
  };

  const moveItemToNav = () => {
    dispatch({
      type: 'return',
    });
  };

  const { isOpen, ...buttonProps } = useToggleDropdownButton();
  const cssVersion = 'epo-priority-container';

  return (
    <>
      <Div
        data-epo={cssVersion}
        ref={outerNav}
        className={`${props.className} ${css(rootStyle(props.minWidth))}`}
      >
        <Div ref={nav} className={`${props.className} ${css(mainStyle())}`}>
          {React.Children.map(state.children, (child, i: number) => {
            return (
              <Div
                ref={(s: HTMLDivElement) => {
                  if (s) {
                    items.set(i, s);
                  }
                }}
                className={`${props.className} ${css(itemStyle(props.itemPadding))}`}
                key={i}
              >
                {child}
              </Div>
            );
          })}
          {state.dropdownItems.length > 0 &&
            props.dropdown({
              dropdownItems: state.dropdownItems as React.ReactElement[],
              buttonProps,
              isOpen,
            })}
        </Div>
      </Div>
    </>
  );
};

PriorityContainerView.defaultProps = {
  itemPadding: 0,
  offset: 0,
  debounce: 0,
  minWidth: '250px',
};