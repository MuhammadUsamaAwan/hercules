type KeyByFn<T> = (item: T) => string | number;

export function keyBy<T>(array: T[], key: keyof T | KeyByFn<T>): Record<string, T> {
  return array.reduce(
    (acc, item) => {
      const keyValue = typeof key === 'function' ? key(item) : String(item[key]);
      acc[keyValue] = item;
      return acc;
    },
    {} as Record<string, T>
  );
}
