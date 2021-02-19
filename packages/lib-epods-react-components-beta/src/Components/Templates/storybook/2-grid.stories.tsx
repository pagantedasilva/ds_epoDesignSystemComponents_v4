
import React from 'react';
import {
  DemoHeader,
  DemoMain,
  DemoSidebar,
  DashboardCard,
  LoginForm
} from './grid-helpers';

export default {
	title: 'Templates/Grid',
  parameters: {
    docs: {
      source: {
        type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: `
Documentation about grid goes here.

## Can have headings

and also... lists.

- like this item
- or this <code>piece of code</code>.
        `
      }
    }
  }
};

export const NoopComp = () => null;

const LIMIT_HEIGHT_DECORATOR = (height: string = '50vh') => (Story) => <div style={{ height }}><Story/></div>;

export const FixedHeader = () => (
  <div className="w-100 h-100 d-flex flex-column overflow-hidden">
      <DemoHeader />
      <div className="flex-grow-1 overflow-auto">
        <DemoMain />
      </div>
    </div> 
)
FixedHeader.parameters = {
  docs: {
    description: {
      story: `
This example simply uses <code>flex</code> utilities and <code>overflow</code> utitilies.

`
    }
  }
}
FixedHeader.decorators = [LIMIT_HEIGHT_DECORATOR()];

export const Sidebar = () => (
  <div className="v-100 h-100 d-flex overflow-hidden">
    <div className="h-100 overflow-auto">
      <DemoSidebar />
    </div>
    <div className="flex-grow-1 overflow-auto">
      <DemoMain />
    </div>
  </div>
)
Sidebar.parameters = {
  docs: {
    description: {
      story: `
This example simply uses <code>flex</code> utilities and <code>overflow</code> utitilies.

**Notes**: 

- ❌&nbsp; The sidebar renders the space it needs. There's no connection to the grid column's width whatsoever.
`
    }
  }
}
Sidebar.decorators = [LIMIT_HEIGHT_DECORATOR()];

export const FixedHeaderSidebar = () => (
  <div className="w-100 h-100 d-flex flex-column overflow-hidden">
    <DemoHeader />
    <div className="flex-grow-1 d-flex overflow-hidden">
      <div className="overflow-auto">
        <DemoSidebar />
      </div>
      <div className="flex-grow-1 d-flex overflow-hidden">
        <main className="overflow-auto w-100">
          <DemoMain />
        </main>
      </div>
    </div>
  </div>
)
FixedHeaderSidebar.parameters = {
  docs: {
    description: {
      story: `
This example simply uses <code>flex</code> utilities and <code>overflow</code> utitilies.

**Notes**: 

- ❌&nbsp; The sidebar renders the space it needs. There's no connection to the grid column's width whatsoever.
`
    }
  }
}
FixedHeaderSidebar.decorators = [LIMIT_HEIGHT_DECORATOR()];


export const GridSidebar = () => (
  <div className="epo-grid-fluid v-100 h-100">
    <div className="epo-row epo-no-gutter">
      <div className="col-sm-4 vh-100 overflow-auto">
        <DemoSidebar />
      </div>
      <div className="epo-col vh-100 overflow-auto">
        <DemoMain />
      </div>
    </div>
  </div>
)
GridSidebar.parameters = {
  docs: {
    description: {
      story: `

This example simply uses <code>grid</code> utilities and <code>overflow</code> utitilies.
**Notes**: 

- ❌&nbsp; the grid system adds space outside.
- ❌&nbsp; the grid system adds gutter between elements.
- ✅&nbsp; it is possible to use grid column widths for the sidebar.
      `
    }
  }
}
GridSidebar.decorators = [LIMIT_HEIGHT_DECORATOR()];


export const Dashboard = () => (
  <div
    className="epo-grid"
    style={{
      background: "var(--epods--color-blue-50)"
    }}
  >
    <div className="epo-row">      
      <div className="col-lg-3 col-md-6 col-sm-12 mb-l">
      <DashboardCard style={{ background: "var(--epods--color-blue-100)", }} />
      </div>
      <div className="col-lg-3 col-md-6 col-sm-12  mb-l">
        <DashboardCard style={{ background: "var(--epods--color-blue-200)", }} />
      </div>
      <div className="col-lg-3 col-md-6 col-sm-12 mb-l">
        <DashboardCard style={{ background: "var(--epods--color-blue-300)", }} />
      </div>
      <div className="col-lg-3 col-md-6 col-sm-12 mb-l">
        <DashboardCard style={{ background: "var(--epods--color-blue-400)", }} />
      </div>
    </div>

    <div className="epo-row">
      <div className="col-lg-4 col-md-6 col-sm-12 mb-l">
      <DashboardCard style={{ background: "var(--epods--color-green-100)", }} />
      </div>
      <div className="col-lg-4 col-md-6 col-sm-12  mb-l">
        <DashboardCard style={{ background: "var(--epods--color-green-200)", }} />
      </div>
      <div className="col-lg-4 col-md-6 col-sm-12 mb-l">
        <DashboardCard style={{ background: "var(--epods--color-green-300)", }} />
      </div>
    </div>

    <div className="epo-row">
      <div className="col-lg-9 col-md-6 col-sm-12">
        <DashboardCard
          style={{ background: "var(--epods--color-orange-100)", paddingTop: '33.333%'}} />
      </div>
      <div className="col-lg-3 col-md-6 col-sm-12">
        <DashboardCard style={{ background: "var(--epods--color-orange-200)", }} />
      </div>
    </div>
  </div>
)
Dashboard.parameters = {
  docs: {
    description: {
      story: `
**Notes**: 

- ❌&nbsp; the grid system adds space outside.
- ❌&nbsp; the grid system extra spacing on the right side.
- ❌&nbsp; it's not possible to have vertical gutter, we need to use <code>mb-l</code> but it might not be the same as the horizontal gutter.
- ✅&nbsp; it is possible to use grid column widths for the sidebar.
      `
    }
  }
}

export const Cards = () => (
  <div
    className="epo-grid"
    style={{
      background: "var(--epods--color-blue-50)"
    }}
  >
    <ul
      // list style none removes list semantics on some browsers and SR.
      role="list"
      className="epo-row epo-flex epo-flex-wrap"
      style={{ listStyle: "none", padding: 0 }}
    >
      {new Array(8).fill(1).map((_, index) => (
        <li className="col-lg-4 col-md-6 col-sm-12 mb-l">
          <div
            style={{
              background: `var(--epods--color-orange-${
                (index % 10) + 1
              }00)`,
              color: "var(--epods--color-blue-50)",
              height: "200px"
            }}
          />
        </li>
      ))}
    </ul>
  </div>
)
Cards.parameters = {
  docs: {
    description: {
      story: `
**Notes**: 

- ❌&nbsp; some boilerplate needed for a "naked" <ul> maybe we can add a component for this.
- ❌&nbsp; the grid system extra spacing on the right side.
- ❌&nbsp; it's not possible to have vertical gutter, we need to use <code>mb-l</code> but it might not be the same as the horizontal gutter.
- ✅&nbsp; it is possible to use grid column widths for the cards.
      `
    }
  }
}



export const Login = () => (
  <div className="epo-grid v-100 h-100">
    <div className="epo-row align-items-center justify-content-center h-100">
      <div className="col-lg-5">
        <LoginForm />
      </div>
    </div>
  </div>
)
Login.parameters = {
  docs: {
    description: {
      story: `
**Notes**: 

- ❌&nbsp; the grid system adds space outside.
- ❌&nbsp; the grid system extra spacing on the right side.
- ❌&nbsp; it's not possible to have vertical gutter, we need to use <code>mb-l</code> but it might not be the same as the horizontal gutter.
- ❌&nbsp; there is some extra elements needed to vertically and horizontally center the form.
- ✅&nbsp; it is possible to use grid column widths for the form.
      `
    }
  }
}
Login.decorators = [LIMIT_HEIGHT_DECORATOR('400px')];