import React from 'react';
import { useStyletron } from 'styletron-react';
import { Input } from '../../../Input';

export function DndItem({ itemId, ...customProps }: any) {
  const [css] = useStyletron();

  return (
    <div
      className={css({
        width: '100%',
        flexGrow: '1',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
      })}
    >
      <Input value={itemId} className={css({ marginRight: 'var(--epods--space-inset-s)', width: '200px' })} />

      {`DndItem children component`}
    </div>
  );
}
