const returnDuration = 350;
const followTimeConstant = 75;
const settleThreshold = .002;

export function mountPhoenixParallax(hero: HTMLElement, signal: AbortSignal) {
  const flight = hero.querySelector<HTMLElement>('.flight')!;
  const canTrack = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 721px) and (prefers-reduced-motion: no-preference)');
  const options = { signal };
  let current = { x: 0, y: 0 };
  let target = current;
  let pointer: typeof current | undefined;
  let returnFrom: { position: typeof current; start: number } | undefined;
  let frame = 0;
  let lastFrame: number | undefined;

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = undefined;
    current = target = { x: 0, y: 0 };
    pointer = undefined;
    returnFrom = undefined;
    flight.style.removeProperty('--phoenix-x');
    flight.style.removeProperty('--phoenix-y');
  }

  function animate(now: number) {
    frame = 0;
    if (!canTrack.matches) {
      clear();
      return;
    }

    let settled: boolean;
    if (returnFrom) {
      const progress = Math.max(0, (now - returnFrom.start) / returnDuration);
      if (progress >= 1) {
        clear();
        return;
      }
      const remaining = (1 - progress) ** 3;
      current = { x: returnFrom.position.x * remaining, y: returnFrom.position.y * remaining };
      settled = false;
    } else {
      if (pointer) {
        const { left, top, width, height } = hero.getBoundingClientRect();
        const normalize = (position: number, size: number) => Math.max(-1, Math.min(1, position / size * 2 - 1));
        target = { x: normalize(pointer.x - left, width), y: normalize(pointer.y - top, height) };
        pointer = undefined;
      }
      const elapsed = lastFrame === undefined ? 1000 / 60 : now - lastFrame;
      const weight = 1 - Math.exp(-elapsed / followTimeConstant);
      current = {
        x: current.x + (target.x - current.x) * weight,
        y: current.y + (target.y - current.y) * weight
      };
      settled = Math.abs(target.x - current.x) < settleThreshold && Math.abs(target.y - current.y) < settleThreshold;
      if (settled) current = target;
    }
    flight.style.setProperty('--phoenix-x', String(current.x));
    flight.style.setProperty('--phoenix-y', String(current.y));
    lastFrame = settled ? undefined : now;
    if (!settled) queueFrame();
  }

  function queueFrame() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function followPointer(event: PointerEvent) {
    if (!canTrack.matches || event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY };
    returnFrom = undefined;
    queueFrame();
  }

  function returnToRest() {
    if (!canTrack.matches || returnFrom || (!frame && current.x === 0 && current.y === 0)) return;
    pointer = undefined;
    returnFrom = { position: current, start: performance.now() };
    queueFrame();
  }

  hero.addEventListener('pointermove', followPointer, options);
  hero.addEventListener('pointerleave', returnToRest, options);
  window.addEventListener('blur', returnToRest, options);
  canTrack.addEventListener('change', clear, options);
  signal.addEventListener('abort', clear, { once: true });
}
