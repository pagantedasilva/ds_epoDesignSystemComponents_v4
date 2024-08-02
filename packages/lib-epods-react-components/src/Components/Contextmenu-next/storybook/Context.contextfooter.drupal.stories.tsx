import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { ContextFooter, ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '../';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList';
export default {
  title: 'Drupal/Overlays/ContextMenu/ContextFooterComponent',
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
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      defaultValue: 'default',
    },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [show, setshow] = useState<any>(false);
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	return (
		<div>
			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
			<ContextMenu {...menuProps} closeOnClick>
				<ContextMenuItem>
					<div className="px-m" style={{ minWidth: '200px' }}>Some information...</div>
				</ContextMenuItem>
				{show && <ContextMenuItem>
					<PlaceholderComponent className="m-m w-auto" />
				</ContextMenuItem>}
				<ContextMenuItem>
					<ContextFooter>
						<div></div>
						<div>
							<Button
								theme="tertiary-phantom"
								className="mr-s"
								onClick={(e) => { e.stopPropagation(); setshow(!show) }}>
								{show ? "Show info" : "Hide info"}
							</Button>
							<Button
								onClick={() => setshow(false)}>
								Close
							</Button>
						</div>
					</ContextFooter>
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

export const Example = ({ size, ...args }: ContextMenuProps) => {
  const [show, setshow] = useState<any>(false);
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  const props = { ...menuProps, size };
  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  return (
    <div style={{ height: '200px' }}>
      <h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
      <ContextMenu {...props} closeOnClick>
        <ContextMenuItem>
          <div className="p-m" style={{ minWidth: '200px' }}>
            Some information...
          </div>
        </ContextMenuItem>
        {show && (
          <ContextMenuItem>
            <PlaceholderComponent className="m-m w-auto" />
          </ContextMenuItem>
        )}
        <ContextMenuItem>
          <ContextFooter>
            <div></div>
            <div>
              <Button
                theme="tertiary-phantom"
                className="mr-s"
                onClick={(e) => {
                  e.stopPropagation();
                  setshow(!show);
                }}
              >
                {show ? 'Show info' : 'Hide info'}
              </Button>
              <Button onClick={() => setshow(false)}>Close</Button>
            </div>
          </ContextFooter>
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
