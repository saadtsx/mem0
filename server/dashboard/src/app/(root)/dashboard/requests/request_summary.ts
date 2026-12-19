type RequestSample = { statusCode: number; latencyMs: number };

export function requestSummary(logs: readonly RequestSample[]) {
  const count = logs.length;
  let successes = 0;
  let latency = 0;
  for (const log of logs) {
    if (log.statusCode < 400) successes++;
    latency += log.latencyMs;
  }

  return [
    { label: "Recent Requests", value: count },
    {
      label: "Success Rate",
      value: count ? Math.round((successes / count) * 100) + "%" : "--",
    },
    {
      label: "Avg Latency",
      value: count ? Math.round(latency / count) + " ms" : "--",
    },
  ];
}
