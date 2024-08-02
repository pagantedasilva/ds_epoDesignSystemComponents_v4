import * as React from 'react';
import debounce from 'lodash.debounce';

import * as meta from '../../meta-data.json';
import { useToggleDropdownButton, useResizeObserver } from './Hooks';
import { IDummyProps, PriorityContainerState } from './types';
import { reducer } from './utils';
import { useStyletron } from '../../Themes';
import { itemStyle, mainStyle, rootStyle } from './styles';

export const PriorityContainerView: React.FC<IDummyProps> = (props) => {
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
    isEnoughSpace();
    props.onChangeWidth && props.onChangeWidth(outerNavWidth);
  }, [state.children, state.dropdownItems, outerNavWidth]);

  const isEnoughSpace = debounce(() => {
    if (nav.current && outerNav.current) {
      const outerWidth = outerNav.current.offsetWidth;
      const totalWidth = nav.current.offsetWidth;

      if (state.children.length > 0 && totalWidth > outerWidth) {
        moveItemToList();
      } else if (
        state.dropdownItems.length > 0 &&
        outerWidth > totalWidth + state.lastItemWidth[state.lastItemWidth.length - 1] + (props.offset || 0)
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
  const cssVersion = `epo-priority-container-${meta.version}`;

  return (
    <div
      data-testid="epo-priority-container-outer"
      data-epo={cssVersion}
      ref={outerNav}
      className={`${props.containerClassName} ${css(rootStyle(props.minWidth))}`}
      style={props.containerStyle}
    >
      <div
        data-testid="epo-priority-container-nav"
        ref={nav}
        className={`${props.parentClassName} ${css(mainStyle())}`}
        style={props.parentStyle}
      >
        {React.Children.map(state.children, (child, i: number) => {
          return (
            <div
              data-testid="epo-priority-container-child"
              ref={(elem: HTMLDivElement) => {
                if (elem) {
                  items.set(i, elem);
                }
              }}
              className={`${props.itemClassName} ${css(itemStyle(props.itemPadding))}`}
              key={i}
            >
              {child}
            </div>
          );
        })}
        {state.dropdownItems.length > 0 &&
          props.dropdown({
            dropdownItems: state.dropdownItems as React.ReactElement[],
            buttonProps,
            isOpen,
          })}
      </div>
    </div>
  );
};

PriorityContainerView.defaultProps = {
  itemPadding: 0,
  offset: 0,
  debounce: 0,
  minWidth: '250px',
};
