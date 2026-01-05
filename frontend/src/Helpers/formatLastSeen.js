function formatLastSeen(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();

  const options = { hour: "2-digit", minute: "2-digit", hour12: true };
  const timePart = date.toLocaleTimeString("en-IN", options);

  const isToday =
    date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.toDateString() === yesterday.toDateString();

  if (isToday) {
    return `last seen today at ${timePart}`;
  } else if (isYesterday) {
    return `last seen yesterday at ${timePart}`;
  } else {
    const datePart = date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    return `last seen ${datePart} at ${timePart}`;
  }
}

export default formatLastSeen;