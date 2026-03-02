'use client'

import React from 'react';

type StaggerProps = {
  children: React.ReactNode;
  stagger?: number;
  initialDelay?: number;
}

export default function Stagger({
  children,
  stagger = 100,
  initialDelay = 0,
}: StaggerProps) {
  const items = React.Children.toArray(children);

  return (
    <>
      {items.map((child, index) => {
        if (!React.isValidElement(child)) return child;

        return React.cloneElement(child, {
          delay: initialDelay + index * stagger,
        } as React.HTMLAttributes<HTMLElement>);
      })}
    </>
  );
}
