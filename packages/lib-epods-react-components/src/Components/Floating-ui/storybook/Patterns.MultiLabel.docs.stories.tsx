import React from 'react';
import { FloatingContextMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { useContextMenu } from '../../Contextmenu';
import { generateMultiLabelItems } from './utils/StorybookUtils';
import { MIcon } from '../../Icon';

export default {
  title: 'Experimental/FloatingUI/Patterns',
  component: FloatingContextMenu,
  id: 'floating-ui--pattern-multi-label',
  argTypes: {
    items: { table: { category: 'Content' } },
    buttonComponent: { table: { category: 'Content' } },
    onClick: { table: { category: 'Events' }, action: 'onClick' },
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: '',
      },
    },
  },
};

export const MultiLabelItem = () => {
  const [css] = useStyletron();

  const multiLabelItems = generateMultiLabelItems([
    { firstLabel: 'Underline', secondLabel: <MIcon icon="keyboard_arrow_right" /> },
    { firstLabel: 'Comment', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'mode_comment' },
    { firstLabel: 'Tag', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'tag' },
    { firstLabel: 'Deficiency', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'deficiency' },
  ]);

  // Important: Floating ContextMenu requires the DS useContextMenu hook or a custom solution
  const { menuProps, onContextMenu, closeContextMenu } = useContextMenu();

  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--epods--space-inset-m)',
      })}
    >
      <div className="p-m">
        <h4>Floating context menu with multi-label items</h4>
      </div>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '500px',
          border: '1px solid var(--epods--color-border)',
          borderRadius: 'var(--epods--border-radius)',
          gap: 'var(--epods--space-inset-s)',
          padding: 'var(--epods--space-inset-s)',
        })}
        onContextMenu={onContextMenu}
      >
        <h3>Floating context menu</h3>

        <p>Right click to show context menu</p>

        <FloatingContextMenu
          items={multiLabelItems}
          onClick={(selectedItem) => {
            console.log('selectedItem', selectedItem);
          }}
          menuProps={menuProps}
          closeContextMenu={closeContextMenu}
          stylesOverrides={{ ulStyles: { maxHeight: '300px' } }}
        />
      </div>
    </div>
  );
};
