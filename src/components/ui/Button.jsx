import React from 'react';

/**
 * Reusable Button Component
 * Follows Mercedes-Benz design language
 */
export const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'link'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  disabled = false,
  loading = false,
  icon = null,
  iconPosition = 'left',
  href = null,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center font-medium tracking-wider
    uppercase transition-all duration-300 focus:outline-none
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variants = {
    primary: `
      bg-mercedes-black text-white
      hover:bg-mercedes-gray-800
      focus:ring-2 focus:ring-mercedes-gray-400 focus:ring-offset-2
    `,
    secondary: `
      bg-transparent text-mercedes-black border border-mercedes-black
      hover:bg-mercedes-black hover:text-white
      focus:ring-2 focus:ring-mercedes-gray-400 focus:ring-offset-2
    `,
    ghost: `
      bg-transparent text-mercedes-gray-700
      hover:bg-mercedes-gray-100 hover:text-mercedes-black
    `,
    link: `
      bg-transparent text-mercedes-black underline-offset-4
      hover:underline
    `,
    white: `
      bg-white text-mercedes-black
      hover:bg-mercedes-gray-100
      focus:ring-2 focus:ring-white focus:ring-offset-2
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const content = (
    <>
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {icon && iconPosition === 'left' && !loading && (
        <span className="mr-2">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className="ml-2">{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
