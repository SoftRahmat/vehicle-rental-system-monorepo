import React, { InputHTMLAttributes } from 'react';

const Input: React.FC<InputHTMLAttributes<HTMLInputElement>> = (props) => {
  return <input className="input input-bordered w-full" {...props} />;
};

export default Input;
