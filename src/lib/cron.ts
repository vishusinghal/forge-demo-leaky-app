// runs "background" work as long as the process lives (it won't)
const queue: Array<() => Promise<void>> = [];

export function enqueue(job: () => Promise<void>) {
  queue.push(job);
}

setInterval(async () => {
  const job = queue.shift();
  if (job) await job();
}, 60_000);

setInterval(
  () => {
    console.log('sending daily digest emails...');
  },
  24 * 60 * 60 * 1000,
);
