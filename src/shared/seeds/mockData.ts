export interface MockQuiz {
  _id: string;
  title: string;
  course: string;
  topic: string;
  dueDate: string;
  instructions: string;
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: string;
    points: number;
  }>;
  totalPoints: number;
  createdAt: string;
  updatedAt: string;
}

export interface MockAnnouncement {
  _id: string;
  title: string;
  content: string;
  course: string;
  author: {
    _id: string;
    name: string;
    role: string;
  };
  createdAt: string;
  updatedAt: string;
}

export const mockQuizzes: MockQuiz[] = [
  {
    _id: "quiz1",
    title: "JavaScript Fundamentals Quiz",
    course: "Web Development",
    topic: "JavaScript Basics",
    dueDate: "2024-01-25T23:59:59.000Z",
    instructions: "Complete all questions within the time limit. Each question is worth the points indicated.",
    questions: [
      {
        question: "What is JavaScript?",
        options: ["A programming language", "A markup language", "A styling language", "A database"],
        correctAnswer: "A programming language",
        points: 5
      },
      {
        question: "Which keyword is used to declare variables in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        correctAnswer: "All of the above",
        points: 3
      },
      {
        question: "What is the result of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "Error"],
        correctAnswer: "22",
        points: 4
      },
      {
        question: "Which method is used to add elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: "push()",
        points: 3
      }
    ],
    totalPoints: 15,
    createdAt: "2024-01-15T10:00:00.000Z",
    updatedAt: "2024-01-15T10:00:00.000Z"
  },
  {
    _id: "quiz2",
    title: "React Hooks Quiz",
    course: "React Development",
    topic: "React Hooks",
    dueDate: "2024-01-28T23:59:59.000Z",
    instructions: "Test your knowledge of React Hooks. Choose the best answer for each question.",
    questions: [
      {
        question: "Which hook is used to manage state in functional components?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        correctAnswer: "useState",
        points: 5
      },
      {
        question: "What does useEffect do?",
        options: ["Manages state", "Handles side effects", "Creates context", "Optimizes performance"],
        correctAnswer: "Handles side effects",
        points: 4
      },
      {
        question: "When does useEffect run by default?",
        options: ["Only on mount", "Only on unmount", "After every render", "Never"],
        correctAnswer: "After every render",
        points: 3
      }
    ],
    totalPoints: 12,
    createdAt: "2024-01-18T14:30:00.000Z",
    updatedAt: "2024-01-18T14:30:00.000Z"
  },
  {
    _id: "quiz3",
    title: "CSS Grid Layout Quiz",
    course: "CSS & Styling",
    topic: "CSS Grid",
    dueDate: "2024-01-30T23:59:59.000Z",
    instructions: "Demonstrate your understanding of CSS Grid Layout concepts.",
    questions: [
      {
        question: "Which CSS property defines a grid container?",
        options: ["display: grid", "display: flex", "display: block", "display: inline"],
        correctAnswer: "display: grid",
        points: 4
      },
      {
        question: "What does grid-template-columns define?",
        options: ["Row heights", "Column widths", "Grid gaps", "Grid areas"],
        correctAnswer: "Column widths",
        points: 3
      }
    ],
    totalPoints: 7,
    createdAt: "2024-01-20T09:15:00.000Z",
    updatedAt: "2024-01-20T09:15:00.000Z"
  }
];

export const mockAnnouncements: MockAnnouncement[] = [
  {
    _id: "announcement1",
    title: "Important Course Update",
    content: "The course schedule has been updated for next week. Please check your student portal for the new timetable. All classes will start 15 minutes earlier than previously scheduled.",
    course: "Web Development",
    author: {
      _id: "user1",
      name: "Dr. Sarah Johnson",
      role: "teacher"
    },
    createdAt: "2024-01-22T08:00:00.000Z",
    updatedAt: "2024-01-22T08:00:00.000Z"
  },
  {
    _id: "announcement2",
    title: "New Course Material Available",
    content: "Chapter 5 materials have been uploaded to the course portal. This includes the new React Hooks tutorial, practice exercises, and additional reading materials. Please review before the next class.",
    course: "React Development",
    author: {
      _id: "user2",
      name: "Prof. Michael Chen",
      role: "teacher"
    },
    createdAt: "2024-01-21T14:30:00.000Z",
    updatedAt: "2024-01-21T14:30:00.000Z"
  },
  {
    _id: "announcement3",
    title: "Assignment Submission Deadline Extended",
    content: "Due to technical difficulties with the submission portal, the deadline for the JavaScript Fundamentals assignment has been extended by 48 hours. New deadline: January 27th, 11:59 PM.",
    course: "Web Development",
    author: {
      _id: "user3",
      name: "Course Coordinator",
      role: "admin"
    },
    createdAt: "2024-01-20T16:45:00.000Z",
    updatedAt: "2024-01-20T16:45:00.000Z"
  },
  {
    _id: "announcement4",
    title: "Study Group Sessions",
    content: "Weekly study group sessions will begin next Monday. These sessions are optional but highly recommended for students who want additional practice and peer support. Sessions will be held in Room 302 from 6-8 PM.",
    course: "CSS & Styling",
    author: {
      _id: "user4",
      name: "Teaching Assistant",
      role: "teacher"
    },
    createdAt: "2024-01-19T11:20:00.000Z",
    updatedAt: "2024-01-19T11:20:00.000Z"
  },
  {
    _id: "announcement5",
    title: "Final Project Guidelines Released",
    content: "The final project guidelines and requirements have been posted. This project will count for 40% of your final grade. Please review the requirements carefully and start planning your project early. Office hours are available for project consultation.",
    course: "React Development",
    author: {
      _id: "user2",
      name: "Prof. Michael Chen",
      role: "teacher"
    },
    createdAt: "2024-01-18T13:15:00.000Z",
    updatedAt: "2024-01-18T13:15:00.000Z"
  }
];
