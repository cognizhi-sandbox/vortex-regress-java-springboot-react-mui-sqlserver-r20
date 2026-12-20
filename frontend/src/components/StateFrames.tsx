import type { ReactNode } from "react";

const notYet = (): never => {
  throw new Error("VortexNotImplemented");
};

export function EmptyFrame(_props: { title: string; hint: string; action?: ReactNode }): never {
  return notYet();
}
export function ErrorFrame(_props: { title: string; hint: string; onRetry: () => void }): never {
  return notYet();
}
export function LoadingFrame(_props: { label: string }): never {
  return notYet();
}
