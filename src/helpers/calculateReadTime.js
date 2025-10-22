export function calculateReadTime(text) {
  // Count words in the text
  const words = text.trim().split(/\s+/).length;

  // Calculate read time: 100 words = 0.3 minutes
  const readTime = (words / 100) * 0.3;

  // Round to whole number
  return Math.round(readTime);
}


