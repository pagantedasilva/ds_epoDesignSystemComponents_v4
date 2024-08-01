import React from 'react';
import meta from '../../meta-data.json';
import { RenderChildComponents } from '../List/overrides';
import { popOverBodyStyle, popoverInnerStyle, popoverStyle } from './styles';
import { IDummyProps } from './types';

export const popoverOverrides = {
  Body: {
    style: () => ({
      ...popOverBodyStyle(),
      ...popoverStyle(),
      width: 'auto',
      height: 'auto',
      backgroundColor: 'var(--epods--color-bg-transparent)',
      overflow: 'visible',
    }),
  },
  Inner: {
    style: () => {
      return {
        ...popoverInnerStyle(),
      };
    },
  },
};

export const overrides = ({
  props,
  close,
  onClickOutside,
  onCloseList,
}: {
  props: IDummyProps;
  close?: () => void | undefined;
  onClickOutside?: () => void | undefined;
  onCloseList?: () => void | undefined;
}) => {
  const { styleListContainer = {} } = props;

  return {
    List: {
      style: {
        ...styleListContainer,
      },
      props: {
        'data-epo': `epo-list-${meta.version}`,
        part: `epo-list-${meta.version}`,
      },
    },
    Option: {
      props: {
        getChildMenu: (item) => {
          return item.subList ? (
            <RenderChildComponents
              styleListContainer={styleListContainer}
              close={close}
              size={props.size}
              onItemSelect={props.onItemSelect}
              items={item.subList}
              onClickOutside={onClickOutside}
              onCloseList={onCloseList}
            />
          ) : null;
        },
      },
    },
  };
};
