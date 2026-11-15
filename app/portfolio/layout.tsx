import React from "react";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen text-white">
      <div className="w-full mx-auto">{children}</div>
    </div>
  );
}
