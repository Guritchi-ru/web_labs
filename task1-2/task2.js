let messages = [
  "Пойдем гулять в парк?",
  "Кажется, дождь собирается. Лучше пойдем в кино!",
  "Давай, сегодня как раз вышел новый фильм.",
  "Встречаемся через час у кинотеатра."
];

for (let i = 0; i < messages.length; i++) {
  let author;
  if (i % 2 === 0) {
    author = "Друг";
  } else {
    author = "Вы";
  }
  console.log(author + ": " + messages[i]);
}

let searchQuery = "кино";

console.log();
console.log("Поиск сообщений по запросу: " + searchQuery);
console.log("Результаты поиска:");
for (let i = 0; i < messages.length; i++) {
  if (messages[i].includes(searchQuery)) {
    console.log(messages[i]);
  }
}