import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { compute, DEFAULTS, type Inputs, type Outputs } from "../lib/model";

interface Ctx {
  inputs: Inputs;
  out: Outputs;
  set: <K extends keyof Inputs>(key: K, value: Inputs[K]) => void;
  reset: () => void;
}

const SimulatorContext = createContext<Ctx | null>(null);

export function SimulatorProvider({ children }: { children: ReactNode }) {
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const out = useMemo(() => compute(inputs), [inputs]);
  const value = useMemo<Ctx>(
    () => ({
      inputs,
      out,
      set: (key, v) => setInputs((prev) => ({ ...prev, [key]: v })),
      reset: () => setInputs(DEFAULTS),
    }),
    [inputs, out],
  );
  return <SimulatorContext.Provider value={value}>{children}</SimulatorContext.Provider>;
}

export function useSim() {
  const ctx = useContext(SimulatorContext);
  if (!ctx) throw new Error("useSim deve essere usato dentro SimulatorProvider");
  return ctx;
}
