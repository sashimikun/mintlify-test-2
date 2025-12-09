import React, { forwardRef } from 'react';

export interface PageProps {
  children?: React.ReactNode;
  number?: number;
}

export const Page = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <div className="page-content bg-paper-bg shadow-page-right h-full w-full" ref={ref}>
       <div className="h-full w-full border border-transparent">
        {props.children}
       </div>
    </div>
  );
});

export const PageCover = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <div className="page-content bg-[#3a3a3a] text-white flex items-center justify-center shadow-book h-full w-full" ref={ref} data-density="hard">
      <div className="text-center">
        <h2 className="text-4xl font-bold tracking-widest uppercase border-4 border-white p-4">Daily Journal</h2>
        <p className="mt-4 text-gray-400">Personal & Private</p>
      </div>
    </div>
  );
});

Page.displayName = 'Page';
PageCover.displayName = 'PageCover';
