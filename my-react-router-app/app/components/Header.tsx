import React from "react";

export default function Header(): JSX.Element {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-screen-xl mx-auto px-4">
        <h1 className="text-2xl py-4">Restaurant Dashboard</h1>
      </div>
    </header>
  );
}


