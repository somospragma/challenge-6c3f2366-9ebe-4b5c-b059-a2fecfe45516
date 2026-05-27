export const measurePerformance = (callback) => {
  const start = performance.now();
  callback();
  const end = performance.now();
  console.log(`Performance: ${end - start}ms`);
};