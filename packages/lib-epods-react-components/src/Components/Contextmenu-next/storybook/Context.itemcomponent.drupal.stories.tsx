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
  title: 'Drupal/Overlays/ContextMenu/ItemComponent',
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
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	const [toast, setToast] = useState<any>("");

	return (
		<div>
			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
			<hr />
			<p><b>Selected item: </b> {toast} </p>

			<ContextMenu {...menuProps} /* closeOnClick */>
				<FocusManager direction={ArrowDirection.UpDown}>
					<ContextMenuItem>
						<div style={{ width: '250px' }}>
							<label className="text-semibold m-xs">Default</label>
							<BasicItem
								icon={<FilterList size="small" className="mr-s" />}
								label="Individual item 01"
								onClick={(e) => { setToast("Individual item 01"); }}
								onKeyPress={(e) => { setToast("Individual item 01"); }}
							/>
							<SplitItem
								icon={"mode_edit"}
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								icon={false}
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subListItemPosition="rightTop" />

							<label className="text-semibold m-xs">Disabled</label>
							<BasicItem
								icon={false}
								disabled
								label="Individual item 01"
							/>
							<SplitItem
								icon={<FilterList size="small" className="mr-s" />}
								disabled
								label="Individual item 03"
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								icon={"mode_edit"}
								disabled
								label="Individual item 03"
								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subListItemPosition="rightTop" />

							<label className="text-semibold m-xs">Selected</label>
							<BasicItem
								icon={"mode_edit"}
								selected
								label="Individual item 01"
								onClick={(e) => { setToast("Individual item 01"); }}
								onKeyPress={(e) => { setToast("Individual item 01"); }}
							/>
							<SplitItem
								icon={false}
								selected
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								icon={<FilterList size="small" className="mr-s" />}
								selected
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subListItemPosition="rightTop" />
						</div>
					</ContextMenuItem>
				</FocusManager>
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
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  const props = { ...menuProps, size };
  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  const [toast, setToast] = useState<any>('');

  //BasicItem, SplitItem, SubListItem

  return (
    <div style={{ height: '450px' }}>
      <h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
      <hr />
      <p>
        <b>Selected item: </b> {toast}{' '}
      </p>

      <ContextMenu {...props} /* closeOnClick */>
        <FocusManager direction={ArrowDirection.UpDown}>
          <ContextMenuItem>
            <div style={{ width: '250px' }}>
              <label className="text-semibold m-xs">Default</label>
              <BasicItem
                icon={<FilterList size="small" className="mr-s" />}
                label="Individual item 01"
                onClick={(e) => {
                  setToast('Individual item 01');
                }}
                onKeyPress={(e) => {
                  setToast('Individual item 01');
                }}
              />
              <SplitItem
                icon={'mode_edit'}
                label="Individual item 03"
                onClick={() => {
                  setToast('Individual item 03');
                }}
                onKeyPress={() => {
                  setToast('Individual item 03');
                }}
                subItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subItemPosition="rightTop"
              />
              <SubListItem
                icon={false}
                label="Individual item 03"
                onClick={() => {
                  setToast('Individual item 03');
                }}
                onKeyPress={() => {
                  setToast('Individual item 03');
                }}
                subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subListItemPosition="rightTop"
              />

              <label className="text-semibold m-xs">Disabled</label>
              <BasicItem icon={false} disabled label="Individual item 01" />
              <SplitItem
                icon={<FilterList size="small" className="mr-s" />}
                disabled
                label="Individual item 03"
                subItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subItemPosition="rightTop"
              />
              <SubListItem
                icon={'mode_edit'}
                disabled
                label="Individual item 03"
                subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subListItemPosition="rightTop"
              />

              <label className="text-semibold m-xs">Selected</label>
              <BasicItem
                icon={'mode_edit'}
                selected
                label="Individual item 01"
                onClick={(e) => {
                  setToast('Individual item 01');
                }}
                onKeyPress={(e) => {
                  setToast('Individual item 01');
                }}
              />
              <SplitItem
                icon={false}
                selected
                label="Individual item 03"
                onClick={() => {
                  setToast('Individual item 03');
                }}
                onKeyPress={() => {
                  setToast('Individual item 03');
                }}
                subItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subItemPosition="rightTop"
              />
              <SubListItem
                icon={<FilterList size="small" className="mr-s" />}
                selected
                label="Individual item 03"
                onClick={() => {
                  setToast('Individual item 03');
                }}
                onKeyPress={() => {
                  setToast('Individual item 03');
                }}
                subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
                subListItemPosition="rightTop"
              />
            </div>
          </ContextMenuItem>
        </FocusManager>
      </ContextMenu>
    </div>
  );
};

// export const Sizes = () => {
// 	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
// 	function onShow() { console.log('Show'); }
// 	function onHide() { console.log('Hide'); }

// 	const [toast, setToast] = useState<any>("");

// 	//BasicItem, SplitItem, SubListItem

// 	return (
// 		<div>
// 			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
// 			<hr />
// 			<p><b>Selected item: </b> {toast} </p>

// 			<ContextMenu {...menuProps} /* closeOnClick */>
// 				<FocusManager direction={ArrowDirection.UpDown}>
// 					<ContextMenuItem>
// 						<div style={{ width: '250px' }}>
// 							<label className="text-semibold m-xs">Mini</label>
// 							<BasicItem
// 								autoFocus
// 								size="mini"
// 								label="Individual item 01"
// 								onClick={(e) => { setToast("Individual item 01"); }}
// 								onKeyPress={(e) => { setToast("Individual item 01"); }}
// 							/>
// 							<SplitItem
// 								size="mini"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subItemPosition="rightTop" />
// 							<SubListItem
// 								size="mini"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subListItemPosition="rightTop" />

// 							<label className="text-semibold m-xs">Compact</label>
// 							<BasicItem
// 								size="compact"
// 								label="Individual item 01"
// 								onClick={(e) => { setToast("Individual item 01"); }}
// 								onKeyPress={(e) => { setToast("Individual item 01"); }}
// 							/>
// 							<SplitItem
// 								size="compact"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subItemPosition="rightTop" />
// 							<SubListItem
// 								size="compact"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subListItemPosition="rightTop" />

// 							<label className="text-semibold m-xs">Large</label>
// 							<BasicItem
// 								size="large"
// 								label="Individual item 01"
// 								onClick={(e) => { setToast("Individual item 01"); }}
// 								onKeyPress={(e) => { setToast("Individual item 01"); }}
// 							/>
// 							<SplitItem
// 								size="large"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subItemPosition="rightTop" />
// 							<SubListItem
// 								size="large"
// 								label="Individual item 03"
// 								onClick={() => { setToast("Individual item 03") }}
// 								onKeyPress={() => { setToast("Individual item 03") }}
// 								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
// 								subListItemPosition="rightTop" />
// 						</div>
// 					</ContextMenuItem>
// 				</FocusManager>
// 			</ContextMenu>
// 		</div>
// 	);
// }
