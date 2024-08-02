import React from 'react';

import { Panel, StatefulPanel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { ButtonGroup } from '../../Button-group';
import { Button } from '../../Button';

export default {
  title: 'Information/Panel/Patterns/Accordion',
  component: Panel,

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

export const Accordion = () => {
  const title = 'Panel header';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <StatefulPanel size="compact" rounded="rounded-lg-first" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-lg-last" title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};

export const AnseraAccordion = () => {
  const sectionTitle = 'Section name';
  const subSectionTitle = 'Sub Section name';
  const [selectedP, setSelectedP] = React.useState<any>([2]);
  const [selectedSP, setSelectedSP] = React.useState<any>([2]);

  const onClickHandleP = (_event, index) => {
    if (index >= 0) {
      setSelectedP(index);
    }
  };

  const onClickHandleSP = (_event, index) => {
    if (index >= 0) {
      setSelectedSP(index);
    }
  };

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '750px', background: '#FCFED7' }}>
      <StatefulPanel
        size="compact"
        rounded="rounded-first"
        hideBorderBottom
        hideHorizontalSpacing
        hideVerticalSpacing
        title={sectionTitle}
        headerBackground="white"
        transparentContent
      >
        <div style={{ paddingLeft: '36px' }}>Section content</div>
      </StatefulPanel>

      <StatefulPanel
        size="compact"
        rounded="rounded-0"
        hideBorderBottom
        hideHorizontalSpacing
        hideVerticalSpacing
        title={sectionTitle}
        headerBackground="white"
        transparentContent
      >
        <div style={{ paddingLeft: '36px' }}>Section content</div>
      </StatefulPanel>

      <StatefulPanel
        size="compact"
        rounded="rounded-0"
        hideBorderBottom
        hideHorizontalSpacing
        hideVerticalSpacing
        headerBackground="white"
        transparentContent
        title={
          <div className={'d-flex justify-content-between align-items-center w-100 '}>
            <div>{sectionTitle}</div>
            <div
              className="d-flex align-items-center"
              onClick={(e: any) => {
                e.stopPropagation();
              }}
            >
              <ButtonGroup
                id="panel-button-group"
                aria-label="ButtonGroup"
                onClick={onClickHandleP}
                selected={selectedP}
                size="mini"
                theme="tertiary"
                className="my-n-s"
              >
                <Button>SS (1)</Button>
                <Button>SS (4)</Button>
                <Button>SS (14)</Button>
                <Button>SS (1)</Button>
                <Button>SS (1)</Button>
              </ButtonGroup>
            </div>
          </div>
        }
      >
        <div style={{ paddingLeft: '36px' }}>Section content</div>
        <StatefulPanel
          size="compact"
          rounded="rounded-0"
          title={
            <div className={'d-flex justify-content-between align-items-center w-100 '}>
              <div>{subSectionTitle}</div>
              <div
                className="d-flex align-items-center"
                onClick={(e: any) => {
                  e.stopPropagation();
                }}
              >
                <ButtonGroup
                  id="panel-button-group"
                  aria-label="ButtonGroup"
                  onClick={onClickHandleSP}
                  selected={selectedSP}
                  size="mini"
                  theme="tertiary"
                  className="my-n-s"
                >
                  <Button>SS (1)</Button>
                  <Button>SS (4)</Button>
                  <Button>SS (14)</Button>
                  <Button>SS (1)</Button>
                  <Button>SS (1)</Button>
                </ButtonGroup>
              </div>
            </div>
          }
          hideHorizontalSpacing
          hideVerticalSpacing
          hideShadow
          secondLevel
        >
          <div style={{ paddingLeft: '36px' }}>Section content</div>
        </StatefulPanel>
        <StatefulPanel
          size="compact"
          rounded="rounded-0"
          title={subSectionTitle}
          hideBorderBottom
          hideHorizontalSpacing
          hideVerticalSpacing
          hideBorderTop
          hideShadow
          secondLevel
        >
          <div style={{ paddingLeft: '36px' }}>Section content</div>
        </StatefulPanel>
      </StatefulPanel>

      <StatefulPanel
        size="compact"
        rounded="rounded-0"
        hideBorderBottom
        hideHorizontalSpacing
        hideVerticalSpacing
        title={sectionTitle}
        headerBackground="white"
        transparentContent
      >
        <div style={{ paddingLeft: '36px' }}>Section content</div>
      </StatefulPanel>

      <StatefulPanel
        size="compact"
        rounded="rounded-last"
        hideHorizontalSpacing
        hideVerticalSpacing
        headerBackground="white"
        transparentContent
        title={
          <div className={'d-flex justify-content-between align-items-center w-100 '}>
            <div>{sectionTitle}</div>
            <div
              className="d-flex align-items-center"
              onClick={(e: any) => {
                e.stopPropagation();
              }}
            >
              <ButtonGroup
                id="panel-button-group"
                aria-label="ButtonGroup"
                onClick={onClickHandleP}
                selected={selectedP}
                size="mini"
                theme="tertiary"
                className="my-n-s"
              >
                <Button>SS (1)</Button>
                <Button>SS (4)</Button>
                <Button>SS (14)</Button>
                <Button>SS (1)</Button>
                <Button>SS (1)</Button>
              </ButtonGroup>
            </div>
          </div>
        }
      >
        <StatefulPanel
          size="compact"
          rounded="rounded-0"
          title={
            <div className={'d-flex justify-content-between align-items-center w-100 '}>
              <div>{subSectionTitle}</div>
              <div
                className="d-flex align-items-center"
                onClick={(e: any) => {
                  e.stopPropagation();
                }}
              >
                <ButtonGroup
                  id="panel-button-group"
                  aria-label="ButtonGroup"
                  onClick={onClickHandleSP}
                  selected={selectedSP}
                  size="mini"
                  theme="primary"
                  className="my-n-s"
                >
                  <Button>SS (1)</Button>
                  <Button>SS (4)</Button>
                  <Button>SS (14)</Button>
                  <Button>SS (1)</Button>
                  <Button>SS (1)</Button>
                </ButtonGroup>
              </div>
            </div>
          }
          hideBorderBottom
          hideHorizontalSpacing
          hideVerticalSpacing
          hideBorder
          hideShadow
          secondLevel
        >
          <div style={{ paddingLeft: '36px' }}>Section content</div>
        </StatefulPanel>
      </StatefulPanel>
    </div>
  );
};
