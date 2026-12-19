export interface SymbioteOptions {
  /** Milliseconds per sweep. Use zero to switch instantly. */
  duration?: number
  /** Defaults to "symbiote-theme". Use null to disable persistence and tab sync. */
  storageKey?: string | null
  /** Optional single class to toggle on the document root. */
  darkClass?: string | null
}

export interface SymbioteController {
  /** Switch themes or reverse the current animation. */
  toggle(): void
  /** Finish any transition, detach listeners and restore the original aria-pressed. */
  destroy(): void
}

/** Attach to a mounted HTML element or a matching selector in the current document. */
export function symbiote(target: string | HTMLElement, options?: SymbioteOptions): SymbioteController
