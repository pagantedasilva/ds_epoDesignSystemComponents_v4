import React, { ChangeEvent } from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Card } from '../../Card';
import { Checkbox, CheckboxProps } from '../../Checkbox';
import { ExternalPanel } from '../../External-panel';
import { Tag } from '../../Tag';

export default {
  title: 'Filters/ExternalPanelFilter',
  component: Card,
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
        code: `const CheckboxNestedGroup = (props, args: CheckboxProps) => {
					const { checkedItems, checkItemA1, checkItemA2, checkItemB1, checkItemB2 } = props;
				
					const placement = () => {
						return args.labelPlacement === 'left'
							? { paddingRight: 'var(--epods--space-inset-l)' }
							: { paddingLeft: 'var(--epods--space-inset-l)' };
					};
				
					return (
						<>
							<div style={{ display: 'inline-block', width: '300px' }}>
								<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
									<div className="h4">Pre-defined filters</div>
									<Badge className="ml-s" theme="grey">
										{checkedItems.filter(Boolean).length}
									</Badge>
								</div>
								<FocusManager whitelistSelector="div">
									<div tabIndex={0}>
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											onChange={(e: ChangeEvent<HTMLInputElement>) => {
												const target = e.target as HTMLInputElement;
												checkItemA1(target.checked);
												checkItemA2(target.checked);
											}}
											isIndeterminate={checkedItems[0] || checkedItems[1]}
											checked={checkedItems[0] && checkedItems[1]}
										>
											Set A
										</Checkbox>
										<div style={{ ...placement() }}>
											<FocusManager whitelistSelector="div" direction={ArrowDirection.UpDown}>
												<div tabIndex={0}>
													<Checkbox
														aria-label="Checkbox label"
														description={args.description || 'Optional text'}
														checked={checkedItems[0]}
														onChange={(e: ChangeEvent<HTMLInputElement>) => {
															const target = e.target as HTMLInputElement;
															checkItemA1(target.checked);
														}}
													>
														Item A1
													</Checkbox>
												</div>
												<div tabIndex={0}>
													<Checkbox
														aria-label="Checkbox label"
														description={args.description || 'Optional text'}
														checked={checkedItems[1]}
														onChange={(e: ChangeEvent<HTMLInputElement>) => {
															const target = e.target as HTMLInputElement;
															checkItemA2(target.checked);
														}}
													>
														Item A2
													</Checkbox>
												</div>
											</FocusManager>
										</div>
									</div>
									<div tabIndex={0}>
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											onChange={(e: ChangeEvent<HTMLInputElement>) => {
												const target = e.target as HTMLInputElement;
												checkItemB1(target.checked);
												checkItemB2(target.checked);
											}}
											isIndeterminate={checkedItems[2] || checkedItems[3]}
											checked={checkedItems[2] && checkedItems[3]}
										>
											Set B
										</Checkbox>
										<div style={{ ...placement() }}>
											<FocusManager direction={ArrowDirection.UpDown}>
												<div tabIndex={0}>
													<Checkbox
														aria-label="Checkbox label"
														description={args.description || 'Optional text'}
														checked={checkedItems[2]}
														onChange={(e: ChangeEvent<HTMLInputElement>) => {
															const target = e.target as HTMLInputElement;
															checkItemB1(target.checked);
														}}
													>
														Item B1
													</Checkbox>
												</div>
												<div tabIndex={0}>
													<Checkbox
														aria-label="Checkbox label"
														description={args.description || 'Optional text'}
														checked={checkedItems[3]}
														onChange={(e: ChangeEvent<HTMLInputElement>) => {
															const target = e.target as HTMLInputElement;
															checkItemB2(target.checked);
														}}
													>
														Item B2
													</Checkbox>
												</div>
											</FocusManager>
										</div>
									</div>
								</FocusManager>
							</div>
						</>
					);
				};
				
				export const Example = () => {
					const [checkA1, setCheckA1] = React.useState(false);
					const [checkA2, setCheckA2] = React.useState(false);
					const [checkB1, setCheckB1] = React.useState(false);
					const [checkB2, setCheckB2] = React.useState(false);
					const [expanded, setExpanded] = React.useState(false);
				
					const handleClick = () => {
						setExpanded(!expanded);
					};
				
					const handleUpdateCheckboxA1 = (checked: boolean) => {
						setCheckA1(checked);
					};
				
					const handleUpdateCheckboxA2 = (checked: boolean) => {
						setCheckA2(checked);
					};
				
					const handleUpdateCheckboxB1 = (checked: boolean) => {
						setCheckB1(checked);
					};
				
					const handleUpdateCheckboxB2 = (checked: boolean) => {
						setCheckB2(checked);
					};
				
					return (
						<>
							<Button
								theme="tertiary"
								iconBefore="filter_funnel_outline"
								iconAfter="keyboard_arrow_down"
								onClick={() => handleClick()}
							>
								<Badge theme="green" className="ml-xs">
									{[checkA1, checkA2, checkB1, checkB2].filter(Boolean).length}
								</Badge>
							</Button>
							<div style={{ width: '400px', marginTop: '25px' }}>
								<ExternalPanel expanded={expanded}>
									{CheckboxNestedGroup(
										{
											checkedItems: [checkA1, checkA2, checkB1, checkB2],
											checkItemA1: handleUpdateCheckboxA1,
											checkItemA2: handleUpdateCheckboxA2,
											checkItemB1: handleUpdateCheckboxB1,
											checkItemB2: handleUpdateCheckboxB2,
										},
										{},
									)}
								</ExternalPanel>
							</div>
							<div className="d-flex flex-column">
								<div>
									{checkA1 && <Tag onActionClick={() => handleUpdateCheckboxA1(false)}>Subset A1</Tag>}
									{checkA2 && <Tag onActionClick={() => handleUpdateCheckboxA2(false)}>Subset A2</Tag>}
									{checkA1 && checkA2 && (
										<Tag
											onActionClick={() => {
												handleUpdateCheckboxA1(false);
												handleUpdateCheckboxA2(false);
											}}
										>
											Set A
										</Tag>
									)}
								</div>
								<div>
									{checkB1 && <Tag onActionClick={() => handleUpdateCheckboxB1(false)}>Subset B1</Tag>}
									{checkB2 && <Tag onActionClick={() => handleUpdateCheckboxB2(false)}>Subset B2</Tag>}
									{checkB1 && checkB2 && (
										<Tag
											onActionClick={() => {
												handleUpdateCheckboxB1(false);
												handleUpdateCheckboxB2(false);
											}}
										>
											Set B
										</Tag>
									)}
								</div>
							</div>
						</>
					);
				};`,
      },
    },
  },
};

const CheckboxNestedGroup = (props, args: CheckboxProps) => {
  const { checkedItems, checkItemA1, checkItemA2, checkItemB1, checkItemB2 } = props;

  const placement = () => {
    return args.labelPlacement === 'left'
      ? { paddingRight: 'var(--epods--space-inset-l)' }
      : { paddingLeft: 'var(--epods--space-inset-l)' };
  };

  return (
    <>
      <div style={{ display: 'inline-block', width: '300px' }}>
        <div style={{ display: 'flex', padding: '8px' }} className="mb-s">
          <div className="h4">Pre-defined filters</div>
          <Badge className="ml-s" theme="grey">
            {checkedItems.filter(Boolean).length}
          </Badge>
        </div>
        <div>
          <Checkbox
            description={args.description || 'Optional text'}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const target = e.target as HTMLInputElement;
              checkItemA1(target.checked);
              checkItemA2(target.checked);
            }}
            isIndeterminate={checkedItems[0] || checkedItems[1]}
            checked={checkedItems[0] && checkedItems[1]}
          >
            Set A
          </Checkbox>
          <div style={{ ...placement() }}>
            <div>
              <Checkbox
                description={args.description || 'Optional text'}
                checked={checkedItems[0]}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const target = e.target as HTMLInputElement;
                  checkItemA1(target.checked);
                }}
              >
                Item A1
              </Checkbox>
            </div>
            <div>
              <Checkbox
                description={args.description || 'Optional text'}
                checked={checkedItems[1]}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const target = e.target as HTMLInputElement;
                  checkItemA2(target.checked);
                }}
              >
                Item A2
              </Checkbox>
            </div>
          </div>
        </div>
        <div>
          <Checkbox
            description={args.description || 'Optional text'}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const target = e.target as HTMLInputElement;
              checkItemB1(target.checked);
              checkItemB2(target.checked);
            }}
            isIndeterminate={checkedItems[2] || checkedItems[3]}
            checked={checkedItems[2] && checkedItems[3]}
          >
            Set B
          </Checkbox>
          <div style={{ ...placement() }}>
            <div>
              <Checkbox
                description={args.description || 'Optional text'}
                checked={checkedItems[2]}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const target = e.target as HTMLInputElement;
                  checkItemB1(target.checked);
                }}
              >
                Item B1
              </Checkbox>
            </div>
            <div>
              <Checkbox
                description={args.description || 'Optional text'}
                checked={checkedItems[3]}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const target = e.target as HTMLInputElement;
                  checkItemB2(target.checked);
                }}
              >
                Item B2
              </Checkbox>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const Example = () => {
  const [checkA1, setCheckA1] = React.useState(false);
  const [checkA2, setCheckA2] = React.useState(false);
  const [checkB1, setCheckB1] = React.useState(false);
  const [checkB2, setCheckB2] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  const handleClick = () => {
    setExpanded(!expanded);
  };

  const handleUpdateCheckboxA1 = (checked: boolean) => {
    setCheckA1(checked);
  };

  const handleUpdateCheckboxA2 = (checked: boolean) => {
    setCheckA2(checked);
  };

  const handleUpdateCheckboxB1 = (checked: boolean) => {
    setCheckB1(checked);
  };

  const handleUpdateCheckboxB2 = (checked: boolean) => {
    setCheckB2(checked);
  };

  return (
    <>
      <Button
        theme="tertiary"
        iconBefore="filter_funnel_outline"
        iconAfter="keyboard_arrow_down"
        onClick={() => handleClick()}
      >
        <Badge theme="green" className="ml-xs">
          {[checkA1, checkA2, checkB1, checkB2].filter(Boolean).length}
        </Badge>
      </Button>
      <div style={{ width: '400px', marginTop: '25px' }}>
        <ExternalPanel expanded={expanded}>
          {CheckboxNestedGroup(
            {
              checkedItems: [checkA1, checkA2, checkB1, checkB2],
              checkItemA1: handleUpdateCheckboxA1,
              checkItemA2: handleUpdateCheckboxA2,
              checkItemB1: handleUpdateCheckboxB1,
              checkItemB2: handleUpdateCheckboxB2,
            },
            {}
          )}
        </ExternalPanel>
      </div>
      <div className="d-flex flex-column">
        <div>
          {checkA1 && <Tag onActionClick={() => handleUpdateCheckboxA1(false)}>Subset A1</Tag>}
          {checkA2 && <Tag onActionClick={() => handleUpdateCheckboxA2(false)}>Subset A2</Tag>}
          {checkA1 && checkA2 && (
            <Tag
              onActionClick={() => {
                handleUpdateCheckboxA1(false);
                handleUpdateCheckboxA2(false);
              }}
            >
              Set A
            </Tag>
          )}
        </div>
        <div>
          {checkB1 && <Tag onActionClick={() => handleUpdateCheckboxB1(false)}>Subset B1</Tag>}
          {checkB2 && <Tag onActionClick={() => handleUpdateCheckboxB2(false)}>Subset B2</Tag>}
          {checkB1 && checkB2 && (
            <Tag
              onActionClick={() => {
                handleUpdateCheckboxB1(false);
                handleUpdateCheckboxB2(false);
              }}
            >
              Set B
            </Tag>
          )}
        </div>
      </div>
    </>
  );
};
