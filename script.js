// 1. Array contendo as perguntas, opções e a resposta correta
const questions = [
    {
        question: "Qual é o principal objetivo da regra dos 3 R's?",
        options: [
            "Respirar, Repousar e Refletir",
            "Reduzir, Reutilizar e Reciclar",
            "Recolher, Repassar e Replantar",
            "Reconstruir, Renovar e Reavaliar"
        ],
        answer: 1 // O índice da resposta correta (0, 1, 2 ou 3)
    },
    {
        question: "Qual destas é considerada uma fonte de energia limpa e renovável?",
        options: ["Carvão Mineral", "Gás Natural", "Energia Eólica", "Petróleo"],
        answer: 2
    },
    {
        question: "O que é o Efeito Estufa?",
        options: [
            "Um fenômeno natural que mantém o planeta aquecido.",
            "Um gás tóxico produzido por indústrias.",
            "Uma técnica de plantio em estufas de vidro.",
            "O congelamento das calotas polares."
        ],
        answer: 0
    },
    {
        question: "Qual atitude do dia a dia mais ajuda a economizar água?",
        options: [
            "Lavar a calçada com mangueira todos os dias.",
            "Deixar a torneira aberta ao escovar os dentes.",
            "Tomar banhos mais curtos e fechar o chuveiro ao se ensaboar.",
            "Regar as plantas ao meio-dia."
        ],
        answer: 2
    }
];

// 2. Seleção de elementos do HTML
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const resultContainer = document.getElementById("result-container");
const questionContainer = document.getElementById("question-container");
const scoreText = document.getElementById("score-text");
const feedbackText = document.getElementById("feedback-text");
const restartBtn = document.getElementById("restart-btn");

// 3. Variáveis de controle do jogo
let currentQuestionIndex = 0;
let score = 0;

// 4. Função para iniciar o quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    loadQuestion();
}

// 5. Função para carregar uma pergunta na tela
function loadQuestion() {
    // Limpa as opções anteriores
    optionsContainer.innerHTML = "";
    
    // Pega a pergunta atual
    const currentQuestion = questions[currentQuestionIndex];
    
    // Atualiza o texto da pergunta
    questionElement.innerText = currentQuestion.question;
    
    // Cria um botão para cada opção
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("btn");
        
        // Adiciona o evento de clique para checar a resposta
        button.addEventListener("click", () => checkAnswer(index, button));
        
        optionsContainer.appendChild(button);
    });
}

// 6. Função para checar se a resposta está correta
function checkAnswer(selectedIndex, buttonClicked) {
    const currentQuestion = questions[currentQuestionIndex];
    
    // Desabilita todos os botões após o clique para evitar múltiplos cliques
    const allButtons = optionsContainer.querySelectorAll(".btn");
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQuestion.answer) {
        buttonClicked.classList.add("correct");
        score++;
    } else {
        buttonClicked.classList.add("wrong");
        // Destaca a resposta certa mesmo se o usuário errou
        allButtons[currentQuestion.answer].classList.add("correct");
    }

    // Espera 1.5 segundos antes de passar para a próxima pergunta
    setTimeout(() => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

// 7. Função para exibir o resultado final e o feedback
function showResults() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    
    scoreText.innerText = `Você acertou ${score} de ${questions.length} perguntas!`;
    
    // Lógica de feedback baseada na pontuação
    if (score === questions.length) {
        feedbackText.innerText = "Perfeito! Você é um verdadeiro guardião do planeta! 🌍💚";
    } else if (score >= questions.length / 2) {
        feedbackText.innerText = "Muito bom! Você tem uma boa noção, mas sempre podemos aprender mais a cuidar da Terra. 🌱";
    } else {
        feedbackText.innerText = "Foi um bom começo, mas vale a pena estudar um pouco mais sobre como proteger nosso meio ambiente! ♻️";
    }
}

// 8. Evento para o botão de reiniciar
restartBtn.addEventListener("click", startQuiz);

// Inicializa o quiz assim que a página carrega
startQuiz();