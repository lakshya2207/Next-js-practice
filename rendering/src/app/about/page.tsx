"use client";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";

export default function Page() {
  const theme = useTheme();
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    setDate(new Date().toLocaleString());
  }, []);

  return (
    <>
      <h1 style={{ color: theme.colors.primary }}>Component</h1>
      <h1>Time is {date ?? "Loading..."}</h1>
    </>
  );
}
