import React from 'react';

export function DemoHeader() {
  return (
    <header
      style={{
        background: "var(--epods--color-blue-900)",
        color: "var(--epods--color-blue-50)"
      }}
    >
      <div
        className="font-monospace"
        style={{
          display: "flex",
          placeItems: "center",
          margin: "1rem"
        }}
      >
        FIXED HEADER
      </div>
    </header>
  );
}

export const DemoSidebar: React.FC = (props) => {
  const { children, ...rest } = props;
  return (
    <div
      style={{
        background: "var(--epods--color-blue-100)",
        padding: "1rem"
      }}
      {...rest}
    >
      {children ? (
        children
      ) : (
        <div
          className="font-monospace"
          style={{
            height: "200vh",
            background: "rgba(0, 0, 0, 0.1)",

            display: "flex",
            justifyContent: "center",
            textAlign: "center"
          }}
        >
          <span>
            NAV
            <br />
            (scroll here to test)
          </span>
        </div>
      )}
    </div>
  );
}

export function DemoMain() {
  return (
    <div
      style={{
        padding: "1rem",
        background: "var(--epods--color-blue-50)"
      }}
    >
      <div
        className="font-monospace"
        style={{
          height: "400vh",
          display: "flex",
          justifyContent: "center",
          padding: "3rem",
          textAlign: "center"
        }}
      >
        <span>
          MAIN
          <br />
          (scroll here to test)
        </span>
      </div>
    </div>
  );
}


export const DashboardCard: React.FC<{
  style?: object
}> = ({style = {}}) => (
  <div
    style={{
      background: "var(--epods--color-blue-100)",
      color: "var(--epods--color-blue-50)",
      paddingTop: "50%",
      height: "100%",
      ...style,
    }}
  />
)

export function LoginForm() {
  return (
    <div
      style={{
        background: "var(--epods--color-grey-50)",
        color: "var(--epods--color-grey-700)",
        // height: 400,
        textAlign: "center",
        padding: "2rem"
      }}
    >
      <h1>Welcome Back</h1>

      <div style={{
        width: '100%',
        height: 40,
        background: "var(--epods--color-grey-200)",
        marginTop: '1rem',
        marginBottom: '1rem',
      }} />
      <div style={{
        width: '100%',
        height: 40,
        background: "var(--epods--color-grey-200)",
        marginTop: '1rem',
        marginBottom: '1rem',
      }} />

      
      <div
        style={{
          marginTop: "2rem",
          marginLeft: "auto",
          background: "var(--epods--color-grey-600)",
          color: "var(--epods--color-grey-50)",
          width: 100,
          height: 44,
          fontWeight: 'bold',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >Log in</div>
    </div>
  )
}