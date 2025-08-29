const quizzes = {
  general: [
    {
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris"
    },
    {
      question: "Who wrote 'Hamlet'?",
      options: ["Shakespeare", "Dante", "Homer", "Goethe"],
      answer: "Shakespeare"
    }
  ],
  math: [
    {
      question: "What is 5 + 7?",
      options: ["10", "12", "14", "15"],
      answer: "12"
    },
    {
      question: "What is 9 × 3?",
      options: ["27", "21", "18", "24"],
      answer: "27"
    }
  ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(type) {
  document.getElementById('home').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';

  if (type === 'random') {
    const allQuestions = [...quizzes.general, ...quizzes.math];
    currentQuiz = shuffleArray(allQuestions).slice(0, 4); // pick 4 random
  } else {
    currentQuiz = quizzes[type];
  }

  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const questionObj = currentQuiz[currentQuestionIndex];
  document.getElementById('question').textContent = questionObj.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = "";

  questionObj.options.forEach(option => {
    const btn = document.createElement('div');
    btn.className = 'option';
    btn.textContent = option;
    btn.onclick = () => selectAnswer(btn, option);
    optionsDiv.appendChild(btn);
  });

  document.getElementById('nextBtn').disabled = true;
}

function selectAnswer(element, selected) {
  const correct = currentQuiz[currentQuestionIndex].answer;
  const options = document.querySelectorAll('.option');

  options.forEach(opt => {
    opt.onclick = null; // disable further clicking
    if (opt.textContent === correct) {
      opt.classList.add('correct');
    }
    if (opt.textContent === selected && selected !== correct) {
      opt.classList.add('wrong');
    }
  });

  if (selected === correct) score++;

  document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz').style.display = 'none';
  document.getElementById('result').style.display = 'block';
  document.getElementById('scoreText').textContent =
    `Your Score: ${score} / ${currentQuiz.length}`;
}

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
