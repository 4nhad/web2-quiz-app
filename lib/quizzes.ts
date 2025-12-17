export type Quiz = {
  id: string;
  title: string;
  questions: {
    text: string;
    options: string[];
    correctIndex: number;
  }[];
};

export const quizzes: Quiz[] = [
  {
    id: "general",
    title: "General Knowledge",
    questions: [
      {
        text: "What is the capital of Canada?",
        options: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
        correctIndex: 1,
      },
      {
        text: "Which planet is known as the Red Planet?",
        options: ["Mars", "Venus", "Jupiter", "Mercury"],
        correctIndex: 0,
      },
      {
        text: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "movies",
    title: "Movies",
    questions: [
      {
        text: "Which movie features the quote “I’ll be back”?",
        options: ["Rocky", "The Terminator", "Titanic", "Inception"],
        correctIndex: 1,
      },
      {
        text: "What is the name of the wizarding school in Harry Potter?",
        options: ["Hogwarts", "Narnia", "Rivendell", "Durmstrang"],
        correctIndex: 0,
      },
      {
        text: "Which is a Pixar movie?",
        options: ["Shrek", "Toy Story", "Ice Age", "Kung Fu Panda"],
        correctIndex: 1,
      },
    ],
  },
];
