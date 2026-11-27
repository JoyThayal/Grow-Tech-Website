"use client";

import { useState, useEffect } from "react";

export function useApkSize(apkUrl?: string, fallbackSize?: string) {
  const [size, setSize] = useState<string | undefined>(fallbackSize);

  useEffect(() => {
    if (!apkUrl) return;

    fetch(`/api/apk-size?url=${encodeURIComponent(apkUrl)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.size) {
          setSize(data.size);
        }
      })
      .catch(() => {});
  }, [apkUrl]);

  return size;
}
