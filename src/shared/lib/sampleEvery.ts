export const sampleEvery = <T>(points: T[], step: number) =>
  step > 1 ? points.filter((_, i) => i % step === 0 || i === points.length - 1) : points
