import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs';
import React, { MouseEvent, useState } from 'react';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '@epo/epods-svg-icons/lib/Icons/FilterList';
export default {
  title: 'Drupal/Navigation/ListItem/ItemComponentStates',
  component: BasicItem,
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

export const Example = () => {
  return (
    <div style={{ height: '450px' }}>
      <div style={{ width: '250px' }}>
        <label className="text-semibold mx-s d-block">Disabled</label>
        <BasicItem icon={false} disabled id="Individual item 01" label="Individual item 01" />
        <SplitItem
          icon={<FilterList size="small" className="mr-s" />}
          disabled
          id="Individual item 02"
          label="Individual item 02"
          subItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subItemPosition="rightTop"
        />
        <SubListItem
          icon={'mode_edit'}
          disabled
          id="Individual item 03"
          label="Individual item 03"
          subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subListItemPosition="rightTop"
        />

        <label className="text-semibold mx-s d-block mt-m">Selected</label>
        <BasicItem icon={'mode_edit'} selected id="Individual item 04" label="Individual item 04" />
        <SplitItem
          icon={false}
          selected
          id="Individual item 05"
          label="Individual item 05"
          subItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subItemPosition="rightTop"
        />
        <SubListItem
          icon={<FilterList size="small" className="mr-s" />}
          selected
          id="Individual item 07"
          label="Individual item 07"
          subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subListItemPosition="rightTop"
        />
      </div>
    </div>
  );
};
