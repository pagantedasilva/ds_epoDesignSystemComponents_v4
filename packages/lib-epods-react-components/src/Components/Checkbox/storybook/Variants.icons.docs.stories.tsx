import React, { useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Checkbox } from '..';
import { Tooltip } from '../../Tooltip';

export default {
  title: 'Forms/Checkbox/Variants/Icons',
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
        code: `export const Icons = () => {
						const [checkA, setCheckA] = useState(false);
						const [checkB, setCheckB] = useState(true);
						return (
							<div>
								<div className="d-flex">
									<Tooltip content="Favourite" placement="right">
										<div>
											<Checkbox
												aria-label="Favourite"
												checked={checkA}
												id="e01"
												onChange={(e) => {
													const target = e.target as HTMLInputElement;
													setCheckA(target.checked);
												}}
												checkmarkIcon="search"
												className="d-inline"
											/>
										</div>
									</Tooltip>
									<label htmlFor="e01" className="d-inline">
										Checkmark icon
									</label>
								</div>
								<br />
								<div className="d-flex">
									<Tooltip content="Like">
										<div className="d-inline-flex">
											<Checkbox
												aria-label="Like"
												checked={checkB}
												id="e02"
												onChange={(e) => {
													const target = e.target as HTMLInputElement;
													setCheckB(target.checked);
												}}
												checkmarkIcon="search"
												checkmarkIconActive="purple"
											/>
										</div>
									</Tooltip>
									<label htmlFor="e02" className="d-inline-flex">
										Checkmark icon and active colour
									</label>
								</div>
							</div>
						);
					};`,
      },
    },
  },
};

export const Icons = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);
  return (
    <div>
      <div className="d-flex">
        <Tooltip content="Favourite" placement="right">
          <div>
            <Checkbox
              aria-label="Favourite"
              checked={checkA}
              id="e01"
              onChange={(e) => {
                const target = e.target as HTMLInputElement;
                setCheckA(target.checked);
              }}
              checkmarkIcon="search"
              className="d-inline"
            />
          </div>
        </Tooltip>
        <label htmlFor="e01" className="d-inline">
          Checkmark icon
        </label>
      </div>
      <br />
      <div className="d-flex">
        <Tooltip content="Like">
          <div className="d-inline-flex">
            <Checkbox
              aria-label="Like"
              checked={checkB}
              id="e02"
              onChange={(e) => {
                const target = e.target as HTMLInputElement;
                setCheckB(target.checked);
              }}
              checkmarkIcon="search"
              checkmarkIconActive="purple"
            />
          </div>
        </Tooltip>
        <label htmlFor="e02" className="d-inline-flex">
          Checkmark icon and active colour
        </label>
      </div>
    </div>
  );
};
