import React from "react";

export default function Footer(): JSX.Element {
  return (
    <footer className="mt-6 py-4 text-slate-600 text-sm">
      <div className="max-w-screen-xl mx-auto px-4">
        <p>
          © <span id="year">{new Date().getFullYear()}</span> Restaurant Dashboard
        </p>
      </div>
    </footer>
  );
}


