"use client";

import { VariableLetters } from "./weight-wave";

export function TextPressure(props: { text: string; className?: string }) {
  return <VariableLetters {...props} pressure />;
}
