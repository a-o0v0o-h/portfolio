type ClassValue = string | false | null | undefined;

export const cn = (...classes: ClassValue[]) => {
  return classes
    .filter((value) => typeof value === 'string')
    .map((value) => value.trim())
    .filter((value) => value !== '')
    .join(' ');
};
