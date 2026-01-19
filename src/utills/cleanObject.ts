export function cleanObject(obj:any) {
  return Object.fromEntries(
    Object.entries(obj)
      .filter(([key, value]) => key && value != null && value !== '' && !(typeof value === 'object' && Object.keys(value).length === 0))
  );
}
