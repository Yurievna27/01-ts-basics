export default function loadFromLocalStorage<T>(key:string, defaultValue:T): T {
  const saved = localStorage.getItem(key);
  return saved === null ? defaultValue : JSON.parse(saved)
}
const theme: string = loadFromLocalStorage("theme", "light");
const volume: number = loadFromLocalStorage("volume", 50);
const favorites: string[] = loadFromLocalStorage("favorites", [])

favorites.push("Phone");

console.log(theme, volume, favorites)