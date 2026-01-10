'use client';

import React from "react";
import { MdxVideoPlayer } from "./mdx-video-player";
import clsx from "clsx";

// Exemplo de uso com CSS personalizado usando Tailwind
export function ResponsiveVideoGrid({ children }: { children: React.ReactNode }) {
  const items = React.Children.toArray(children);
  const isSingle = items.length === 1;

  if (isSingle) {
    return (
      <div className="flex justify-baseline">
        <div className="w-full max-w-xl">{items[0]}</div>
      </div>
    );
  }

  return (
    <div className={clsx(
      "grid grid-cols-1 sm:grid-cols-2 gap-8"
    )}>
      {items.map((item, index) => (
        <div key={index} className="w-full">
          {item}
        </div>
      ))}
    </div>
  );
}
