function measure(input?: string) {
  const text = input?.trim().replace(",", ".");
  if (!text) return;
  const video = /^(\d+)K\s+(\d+)$/.exec(text);
  if (video) return { unit: "video", value: +video[1], fps: +video[2] };
  const bt = /^Bluetooth (\d+)\.(\d+)$/.exec(text);
  if (bt) return { unit: "bluetooth", value: +bt[1], fps: +bt[2] };
  const match =
    /^([\d]+(?:\.\d+)?)\s*(kg|g|mm|GB|MP|mAh|W|["″”](?:\s+\w+)?)$/.exec(text);
  if (!match) return;
  const unit = match[2];
  if (unit === "kg") return { unit: "g", value: +match[1] * 1000 };
  return { unit: /^["″”]/.test(unit) ? "inch" : unit, value: +match[1] };
}

export function compareValues(left?: string, right?: string) {
  const a = measure(left),
    b = measure(right);
  if (!a || !b || a.unit !== b.unit) return 0;
  return a.value - b.value || (a.fps ?? 0) - (b.fps ?? 0);
}
