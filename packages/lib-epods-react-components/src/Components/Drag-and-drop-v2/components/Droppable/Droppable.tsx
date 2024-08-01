import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { IDummyProps } from './types';

export const Droppable = (props: IDummyProps) => {
  const { useDroppableArguments, children } = props;
  const { setNodeRef } = useDroppable(useDroppableArguments);

  return <div ref={setNodeRef}>{children}</div>;
};
