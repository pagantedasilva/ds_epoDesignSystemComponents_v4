import React from 'react';
import { NodeProps } from './types';
import { Node } from './viewNode';

interface NodeGroupProps extends NodeProps {
  getClasses: (className: string) => string;
}

export const NodeGroup = (props: NodeGroupProps) => {
  const { data, element, expandedIds, getClasses, baseClassNames, level, ...rest } = props;
  return (
    <ul
      role="group"
      className={getClasses(baseClassNames.nodeGroup)}
      style={{
        borderLeft: '1px solid var(--epods--color-border-light)',
        marginLeft: 'var(--epods--treeview-children-ul-margin)',
        paddingLeft: rest.indentation == 'compact' ? '10px' : '25px',
        backgroundColor: 'var(--epods--color-bg)',
      }}
    >
      {expandedIds.has(element.id) &&
        element.children.map((x: any, index: number) => (
          <Node
            {...rest}
            data={data}
            expandedIds={expandedIds}
            baseClassNames={baseClassNames}
            key={x}
            element={data[x]}
            setSize={element.children.length}
            posInSet={index + 1}
            level={level + 1}
          />
        ))}
    </ul>
  );
};
