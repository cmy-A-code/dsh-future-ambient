/**
 * dsh-future-ambient host half.
 *
 * The whole effect lives in the browser half (lib/client.js): it injects a
 * pointer-events-none overlay with drifting aurora, starfield, a slow scan
 * beam and a cursor glow. The host half exists only so the loader entry has a
 * module to mount; it registers no tools, services or config.
 */
export const name = 'dsh-future-ambient';

export function apply() {
  // Intentionally empty: all rendering happens in the client half.
}
