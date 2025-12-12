import React, { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' };

const VARIANT: Record<string, string> = {
  primary: 'btn btn-neutral',
  ghost: 'btn btn-ghost'
};

const Button: React.FC<Props> = ({ variant = 'primary', children, ...rest }) => {
  return (
    <button className={VARIANT[variant]} {...rest}>
      {children}
    </button>
  );
};

export default Button;
