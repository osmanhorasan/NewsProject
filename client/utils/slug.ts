export default function endsWithNumbers(text: string) {
  const regex = /\d+$/;
  return regex.test(text); // true ya da false döner
}

export function determineLevelFromURL(number: number) {
  const levels = ['city', 'district', 'neighborhood', 'street', 'slug'];
  const level: any = levels[number] || 'unknown'
  return level;
}