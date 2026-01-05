export const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
};
  
export const applySavedTheme = () => {
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
    if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
    } else {
    document.documentElement.classList.remove('dark');
    }
} else {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
}
};


export function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  const intervals = {
    Y: 31536000,
    M: 2592000,
    W: 604800,
    D: 86400,
    H: 3600,
    min: 60,
  };

  if (seconds < 60) return "Just now";

  for (const [unit, value] of Object.entries(intervals)) {
    const count = Math.floor(seconds / value);
    if (count >= 1) {
    //   return count === 1 ? `1 ${unit} ago` : `${count} ${unit}s ago`;
        return `${count} ${unit} ago`;
    }
  }
}