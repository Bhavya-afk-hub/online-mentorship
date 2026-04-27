import React from 'react';

const Card = ({
  children,
  className = '',
  hover = true,
  glass = true,
  ...props
}) => {
  const baseClasses = 'rounded-xl p-6 shadow-2xl transition-all duration-300';
  const glassClasses = glass ? 'glass' : 'bg-dark-800';
  const hoverClasses = hover ? 'card-hover' : '';

  return (
    <div
      className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;