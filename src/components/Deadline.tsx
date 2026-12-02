"use client";

import { useEffect, useState } from "react";

export function Deadline({ iso, label }: { iso: string | null; label: string | null }) {
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (iso && Date.now() > new Date(iso).getTime()) setClosed(true);
  }, [iso]);
  if (!iso || !label) return null;
  return (
    <span className="deadline">
      {closed ? "Closed" : "Deadline"} · {label}
    </span>
  );
}
