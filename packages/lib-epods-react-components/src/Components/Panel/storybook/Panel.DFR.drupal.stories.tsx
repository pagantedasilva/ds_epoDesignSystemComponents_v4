import React from 'react';

import { Button } from '../../Button';
import { PanelFooter, Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '../../Contextmenu-next';
import { Paragraph } from '../../Typography';

export default {
  title: 'Drupal/Information/Panel/CustomHeader/DFR',
  component: Panel,

  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [status, setStatus] = React.useState(false);

	const handleClick = (e: Event & KeyboardEvent) => {
		var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
		if (e.type === 'keydown') {
			if (code === ' ' || code == 'Enter') {
				setStatus(!status);
			}
		} else {
			setStatus(!status);
		}
	};

	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });


	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	return (
		<div
			className="p-m my-0"
			style={{ height: '300px', width: '500px' }}
		>
			<Panel

				expanded={status}
				onClick={(e: any) => setStatus(!status)}
				onKeyDown={(e: any) => handleClick(e)}
				overrides={{
					Header: {
						style: {
							paddingTop: 'var(--epods--space-inset-s)',
							paddingBottom: 'var(--epods--space-inset-s)',
							backgroundColor: 'var(--epods--color-bg-active)'
						}
					}
				}}
				title={
					<>
						<h6
							onContextMenu={onContextMenu}
							className={
								'd-flex justify-content-between align-items-center w-100 m-0'
							}
							tabIndex={0}
						>
							<div className="mr-l" >PUBLICATION<br />CN102955658</div>
							<div className="flex-grow-1  mb-0">APPLICATION<br />CN20111246627</div>
							<div className="  mb-0">DATE<br />06.03.2013</div>
						</h6>
						<ContextMenu size={'default'} closeOnClick {...menuProps}>
							<ContextMenuItem>
								<Paragraph className="m-0" style={{ maxWidth: '300px' }} size="compact">A context menu (also called contextual, shortcut, and pop up or pop-up menu) is a menu in a graphical user interface (GUI) that appears upon user interaction, such as a right-click mouse operation.</Paragraph>
							</ContextMenuItem>
						</ContextMenu>
					</>
				}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</Panel>
		</div >
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [status, setStatus] = React.useState(false);

  const handleClick = (e: Event & KeyboardEvent) => {
    var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
    if (e.type === 'keydown') {
      if (code === ' ' || code == 'Enter') {
        setStatus(!status);
      }
    } else {
      setStatus(!status);
    }
  };

  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });

  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  return (
    <div className="p-m my-0" style={{ height: '300px', width: '500px' }}>
      <Panel
        expanded={status}
        onClick={(e: any) => setStatus(!status)}
        onKeyDown={(e: any) => handleClick(e)}
        overrides={{
          Header: {
            style: {
              paddingTop: 'var(--epods--space-inset-s)',
              paddingBottom: 'var(--epods--space-inset-s)',
              backgroundColor: 'var(--epods--color-bg-active)',
            },
          },
        }}
        title={
          <>
            <h6
              onContextMenu={onContextMenu}
              className={'d-flex justify-content-between align-items-center w-100 m-0'}
              tabIndex={0}
            >
              <div className="mr-l">
                PUBLICATION
                <br />
                CN102955658
              </div>
              <div className="flex-grow-1  mb-0">
                APPLICATION
                <br />
                CN20111246627
              </div>
              <div className="  mb-0">
                DATE
                <br />
                06.03.2013
              </div>
            </h6>
            <ContextMenu size={'default'} closeOnClick {...menuProps}>
              <ContextMenuItem>
                <Paragraph className="m-0" style={{ maxWidth: '300px' }} size="compact">
                  A context menu (also called contextual, shortcut, and pop up or pop-up menu) is a menu in a graphical
                  user interface (GUI) that appears upon user interaction, such as a right-click mouse operation.
                </Paragraph>
              </ContextMenuItem>
            </ContextMenu>
          </>
        }
      >
        <PlaceholderComponent className="mt-0 mb-0" />
      </Panel>
    </div>
  );
};
