import React from 'react';

type AnchorProps = { as?: 'a'; } & React.ComponentProps<'a'>;
type ButtonProps = { as: 'button'; } & React.ComponentProps<'button'>;
type LinkTextProps = AnchorProps | ButtonProps;
export function LinkText({ as = 'a', className = '', ...rest }: LinkTextProps) {
  const Component = as;
  return (
    // @ts-ignore
    <Component
      className={[
        "font-medium text-blue-400 hover:text-blue-300 transition ease-in-out duration-150 hover:underline",
        className
      ].join(' ')}
      {...rest} />
  );
}
