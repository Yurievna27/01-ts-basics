export default function loadFromStorage<T>(key:string, defaultValue:T): T {
  const saved = localStorage.getItem(key);
  return saved === null ? defaultValue : JSON.parse(saved)
}
const theme: string = loadFromStorage("theme", "light");
const volume: number = loadFromStorage("volume", 50);
const favorites = loadFromStorage<string[]>("favorites", [])

favorites.push("Phone");

console.log(theme, volume, favorites)