import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { ContextFooter, ContextMenu, ContextMenuItem, TagSubMenu, useContextMenu } from '../';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList';
export default {
  title: 'Drupal/Overlays/ContextMenu/RandomPosition',
  component: ContextMenu,
  argTypes: {
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	const setRandomPosition = (e: MouseEvent) => {
		e.stopPropagation()
		visibleOnPosition({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight });
	}

	return (
		<div>
			<Button onClick={setRandomPosition}>Set random position</Button>
			<ContextMenu {...menuProps} closeOnClick>
				<ContextMenuItem>
					<PlaceholderComponent className="m-m w-auto" />
				</ContextMenuItem>
			</ContextMenu>
		</div>
	);
}`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Example = () => {
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  const setRandomPosition = (e: MouseEvent) => {
    e.stopPropagation();
    visibleOnPosition({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight });
  };

  return (
    <div style={{ height: '200px' }}>
      <Button onClick={setRandomPosition}>Set random position</Button>
      <ContextMenu {...menuProps} closeOnClick>
        <ContextMenuItem>
          <PlaceholderComponent className="m-m w-auto" />
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
