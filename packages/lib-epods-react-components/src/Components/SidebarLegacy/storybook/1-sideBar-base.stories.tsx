import React from 'react';
import { SidebarLegacy } from '../';
import {
  contentSidebarBase,
  bottomContent,
  contentSideBarExpanded,
  contentSideBarCollapseButton,
  contentSideBarScrollable,
  contentSideBarWithTitle,
  contentSideBarItemSelected,
  contentSideBarAlignItems,
  contentSideBarBottomSection,
  contentSideBarWithSubItems,
} from './2-sideBar-data';

export default {
  title: 'Navigation/SidebarLegacy',
  parameters: {
    // layout: 'fullscreen',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
    },
  },
};

export const SidebarBase = () => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div
          style={{
            width: '220px',
            display: 'flex',
          }}
        >
          <SidebarLegacy
            items={contentSidebarBase}
            bottomItems={bottomContent}
            isExpanded
            collapseButton
            title="Title"
            itemSelected="search"
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarExpanded = (args: any) => {
  return (
    <div>
      <div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
        <SidebarLegacy items={contentSideBarExpanded} isExpanded collapseButton={false}></SidebarLegacy>
      </div>
    </div>
  );
};

export const SideBarCollapseButton = () => {
  return (
    <div>
      <div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
        <SidebarLegacy
          items={contentSideBarCollapseButton}
          isExpanded
          collapseButton
          onExpand={(status: boolean) => {
            alert(status);
          }}
        ></SidebarLegacy>
      </div>
    </div>
  );
};

export const SideBarScrollable = () => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div style={{ width: '250px' }}>
          <SidebarLegacy
            items={contentSideBarScrollable}
            isExpanded
            collapseButton
            title="Title"
            itemSelected="search"
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarWithTitle = () => {
  return (
    <div>
      <div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
        <SidebarLegacy items={contentSideBarWithTitle} isExpanded collapseButton title="Title"></SidebarLegacy>
      </div>
    </div>
  );
};

export const SideBarItemSelected = (args: any) => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div>
          <SidebarLegacy
            items={contentSideBarItemSelected}
            isExpanded
            collapseButton
            title="Title"
            itemSelected="warnings"
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarAlignItems = () => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div>
          <SidebarLegacy
            items={contentSideBarAlignItems}
            isExpanded
            collapseButton
            title="Title"
            itemSelected="warnings"
            alignItems="center"
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarBottomSection = () => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div>
          <SidebarLegacy
            items={contentSideBarBottomSection}
            bottomItems={bottomContent}
            isExpanded
            collapseButton
            title="Title"
            itemSelected="search"
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarCollapseButtonAtTop = (args: any) => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div>
          <SidebarLegacy
            items={contentSideBarItemSelected}
            isExpanded
            collapseButton
            collapseButtonPosition="top"
            collapseButtonLabel=""
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};

export const SideBarWithSubItems = (args: any) => {
  return (
    <div>
      <div
        style={{
          width: '600px',
          height: '600px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #f2f2f2',
          display: 'flex',
        }}
      >
        <div>
          <SidebarLegacy
            items={contentSideBarWithSubItems}
            isExpanded
            collapseButton
            collapseButtonPosition="top"
            collapseButtonLabel=""
          ></SidebarLegacy>
        </div>
      </div>
    </div>
  );
};
