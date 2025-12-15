import React from 'react';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string;
};

export const Button = ({ label, ...props }: ButtonProps) => (
    <button {...props}>{label}</button>
);
