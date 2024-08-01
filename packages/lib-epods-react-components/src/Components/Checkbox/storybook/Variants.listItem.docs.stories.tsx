import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Checkbox } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Forms/Checkbox/Variants/List Item',
  component: Checkbox,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const ListItem = () => {
					const [checkA, setCheckA] = useState(false);
					const [checkB, setCheckB] = useState(true);
					return (
						<div>
							<Checkbox
								aria-label="Checkbox label"
								data-attr="custom attr"
								checked={checkA}
								onChange={(e: any) => {
									setCheckA(e.target.checked);
								}}
								isListItem
								size="deafult"
							>
								Checkbox label
							</Checkbox>
							<Checkbox
								aria-label="Checkbox label"
								data-attr="custom attr"
								checked={checkB}
								onChange={(e: any) => {
									setCheckB(e.target.checked);
								}}
								isListItem
							>
								Checkbox label
							</Checkbox>
						</div>
					);
				};`,
      },
    },
  },
};

export const ListItem = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);
  return (
    <div>
      <Checkbox
        aria-label="Checkbox label"
        data-attr="custom attr"
        checked={checkA}
        onChange={(e: any) => {
          setCheckA(e.target.checked);
        }}
        isListItem
        size="deafult"
      >
        Checkbox label
      </Checkbox>
      <Checkbox
        aria-label="Checkbox label"
        data-attr="custom attr"
        checked={checkB}
        onChange={(e: any) => {
          setCheckB(e.target.checked);
        }}
        isListItem
      >
        Checkbox label
      </Checkbox>
    </div>
  );
};
