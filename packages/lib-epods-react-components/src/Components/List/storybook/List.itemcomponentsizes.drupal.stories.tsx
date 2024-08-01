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
  title: 'Drupal/Navigation/ListItem/ItemComponentSizes',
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
							<label className="text-semibold m-xs">Mini</label>
							<BasicItem
								autoFocus
								size="mini"
								label="Individual item 01"
								onClick={(e) => { setToast("Individual item 01"); }}
								onKeyPress={(e) => { setToast("Individual item 01"); }}
							/>
							<SplitItem
								size="mini"
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								size="mini"
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subListItemPosition="rightTop" />

							<label className="text-semibold m-xs">Compact</label>
							<BasicItem
								size="compact"
								label="Individual item 01"
								onClick={(e) => { setToast("Individual item 01"); }}
								onKeyPress={(e) => { setToast("Individual item 01"); }}
							/>
							<SplitItem
								size="compact"
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								size="compact"
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subListItemPosition="rightTop" />

							<label className="text-semibold m-xs">Large</label>
							<BasicItem
								size="large"
								label="Individual item 01"
								onClick={(e) => { setToast("Individual item 01"); }}
								onKeyPress={(e) => { setToast("Individual item 01"); }}
							/>
							<SplitItem
								size="large"
								label="Individual item 03"
								onClick={() => { setToast("Individual item 03") }}
								onKeyPress={() => { setToast("Individual item 03") }}
								subItemContent={<PlaceholderComponent className="m-m w-auto" />}
								subItemPosition="rightTop" />
							<SubListItem
								size="large"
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
  const [toast, setToast] = useState<any>('');

  return (
    <div style={{ height: '450px' }}>
      <p>
        <b>Selected item: </b> {toast}{' '}
      </p>

      <FocusManager direction={ArrowDirection.UpDown}>
        <div style={{ width: '250px' }}>
          <label className="text-semibold m-xs">Mini</label>
          <BasicItem
            autoFocus
            size="mini"
            id="Individual item 01"
            label="Individual item 01"
            onClick={(e) => {
              setToast('Individual item 01');
            }}
            onKeyPress={(e) => {
              setToast('Individual item 01');
            }}
          />
          <SplitItem
            size="mini"
            id="Individual item 02"
            label="Individual item 02"
            onClick={() => {
              setToast('Individual item 02');
            }}
            onKeyPress={() => {
              setToast('Individual item 02');
            }}
            subItemContent={<PlaceholderComponent className="m-m w-auto" />}
            subItemPosition="rightTop"
          />
          <SubListItem
            size="mini"
            id="Individual item 03"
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

          <label className="text-semibold m-xs">Compact</label>
          <BasicItem
            size="compact"
            id="Individual item 04"
            label="Individual item 04"
            onClick={(e) => {
              setToast('Individual item 04');
            }}
            onKeyPress={(e) => {
              setToast('Individual item 04');
            }}
          />
          <SplitItem
            size="compact"
            id="Individual item 05"
            label="Individual item 05"
            onClick={() => {
              setToast('Individual item 05');
            }}
            onKeyPress={() => {
              setToast('Individual item 05');
            }}
            subItemContent={<PlaceholderComponent className="m-m w-auto" />}
            subItemPosition="rightTop"
          />
          <SubListItem
            size="compact"
            id="Individual item 06"
            label="Individual item 06"
            onClick={() => {
              setToast('Individual item 06');
            }}
            onKeyPress={() => {
              setToast('Individual item 06');
            }}
            subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
            subListItemPosition="rightTop"
          />

          <label className="text-semibold m-xs">Large</label>
          <BasicItem
            size="large"
            id="Individual item 07"
            label="Individual item 07"
            onClick={(e) => {
              setToast('Individual item 07');
            }}
            onKeyPress={(e) => {
              setToast('Individual item 07');
            }}
          />
          <SplitItem
            size="large"
            id="Individual item 08"
            label="Individual item 08"
            onClick={() => {
              setToast('Individual item 08');
            }}
            onKeyPress={() => {
              setToast('Individual item 08');
            }}
            subItemContent={<PlaceholderComponent className="m-m w-auto" />}
            subItemPosition="rightTop"
          />
          <SubListItem
            size="large"
            id="Individual item 09"
            label="Individual item 09"
            onClick={() => {
              setToast('Individual item 09');
            }}
            onKeyPress={() => {
              setToast('Individual item 09');
            }}
            subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
            subListItemPosition="rightTop"
          />
        </div>
      </FocusManager>
    </div>
  );
};
