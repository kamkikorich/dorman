import type { InputHTMLAttributes, ReactNode } from 'react';

export function SectionBar({ children }: { children: ReactNode }) {
  return <div className="section-bar">{children}</div>;
}

type LineInputProps = InputHTMLAttributes<HTMLInputElement> & {
  lineWidth?: number;
};

export function LineInput({ lineWidth, className = '', style, ...props }: LineInputProps) {
  return (
    <input
      className={`line-input ${className}`}
      style={{ width: lineWidth, ...style }}
      {...props}
    />
  );
}

export function BoxCheckbox({ type = 'checkbox', className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={`box-checkbox ${className}`} {...props} />;
}

export function VisuallyHiddenLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label className="visually-hidden" htmlFor={htmlFor}>
      {children}
    </label>
  );
}
