/** Step player shared by all visualizations: play, pause, step forward/back, reset. */
export function createPlayer(root: HTMLElement, total: number, render: (index: number) => void, delay = 900): void {
  const button = (name: string) => root.querySelector<HTMLButtonElement>(`[data-player="${name}"]`)!;
  const play = button('play');
  const back = button('back');
  const next = button('next');
  const reset = button('reset');
  const counter = root.querySelector<HTMLElement>('[data-player="counter"]')!;
  const status = root.querySelector<HTMLElement>('[aria-live]');
  let index = 0;
  let timer: number | undefined;

  const show = (to: number) => {
    index = Math.max(0, Math.min(total - 1, to));
    render(index);
    counter.textContent = `${index + 1} / ${total}`;
    // aria-disabled keeps keyboard focus on the button at either end
    back.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === total - 1));
  };
  const pause = () => {
    window.clearInterval(timer);
    timer = undefined;
    play.textContent = play.dataset.play!;
    status?.setAttribute('aria-live', 'polite');
  };
  const start = () => {
    if (index === total - 1) show(0);
    play.textContent = play.dataset.pause!;
    status?.setAttribute('aria-live', 'off');
    timer = window.setInterval(() => {
      show(index + 1);
      if (index === total - 1) pause();
    }, delay);
  };

  play.addEventListener('click', () => (timer === undefined ? start() : pause()));
  back.addEventListener('click', () => { pause(); show(index - 1); });
  next.addEventListener('click', () => { pause(); show(index + 1); });
  reset.addEventListener('click', () => { pause(); show(0); });
  show(0);
}
