"use client";

import { VariableLetters } from "./weight-wave";

export function TextPressure(props: { text: string; className?: string; displayFace?: boolean }) {
  return <VariableLetters {...props} pressure />;
}
