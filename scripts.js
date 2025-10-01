// Variáveis de estado do jogo.
let flippedCards = [] // Array para armazenar cartas viradas (sempre terá no máximo duas)
let matchedPairs = 0 // Contador de pares encontrados
let attempts = 0 // Contador de tentativas do jogador
let isCheckingPair = false // Flag para evitar múltiplos cliques durante a verificação

// Array com todas as cartas do jogo
const cardItems = [
  { id: 1, content: '🚀', matched: false },
  { id: 2, content: '🚀', matched: false },
  { id: 3, content: '🛸', matched: false },
  { id: 4, content: '🛸', matched: false },
  { id: 5, content: '🛰️', matched: false },
  { id: 6, content: '🛰️', matched: false },
  { id: 7, content: '🔥', matched: false },
  { id: 8, content: '🔥', matched: false },
  { id: 9, content: '🕹️', matched: false },
  { id: 10, content: '🕹️', matched: false },
  { id: 11, content: '💜', matched: false },
  { id: 12, content: '💜', matched: false },
  { id: 13, content: '⭐', matched: false },
  { id: 14, content: '⭐', matched: false },
  { id: 15, content: '👨‍🚀', matched: false },
  { id: 16, content: '👨‍🚀', matched: false },
]

// Função para embaralhar as cartas
function shuffleCards(array){
  const shuffled = array.sort(() => (Math.random() > 0.5 ? 1 : -1))
  return shuffled
}

function createCard(card) {
  // Cria o elemento principal da carta
  const cardElement = document.createElement('div')
  cardElement.className = 'card'

  // Cria o elemento do emoji
  const emoji = document.createElement('span')
  emoji.className = 'card-emoji'
  emoji.textContent = card.content

  // Adiciona o emoji ao card
  cardElement.appendChild(emoji)

  // Adiciona o evento de clique na carta.
  cardElement.addEventListener('click', () => handleCardClick(cardElement, card))

  return cardElement
}

// Função para renderizar as cartas
function renderCards() {
  const deck = document.getElementById('deck')
  deck.innerHTML = ''

  const cards = shuffleCards(cardItems)
  cards.forEach((item) => {
    const cardElement = createCard(item)
    deck.appendChild(cardElement)
  })
}

function handleCardClick(cardElement, card) {
  if (isCheckingPair || cardElement.classList.contains('revealed')) {
    return
  }
  
  // Revela a carta
  cardElement.classList.add('revealed')

  // Adiciona no Array as cartas que estão viradas
  flippedCards.push({ cardElement, card })

  // Verifica se é a segunda carta virada
  if (flippedCards.length === 2) {
    // Atualiza para verdadeiro para sinalizar que vamos verificar o par
    isCheckingPair = true

    // Incrementa o contador de tentativas
    attempts++

    // Selecioar cartas
    const [firstCard, secondCard] = flippedCards

    if (firstCard.card.content === secondCard.card.content) {
      // Incrementa os pares encontrados
      matchedPairs++      

      // Marca as cartas como encontradas
      cardItems.forEach((item) => {
        if (item.content === firstCard.card.content) {
          item.matched = true
        }
      })

      // Limpa array de cartas viradas
      flippedCards = []

      // Libera a próxima rodada
      isCheckingPair = false

      // Atualiza a pontuação
      updateStats()

      const toFind = cardItems.find((item => item.matched === false))
      if(!toFind) {
        alert(`Parabéns! Você encontrou todos os pares em ${attempts} tentativas.`)
      }

    } else {
      setTimeout(() => {
        firstCard.cardElement.classList.remove('revealed')
        secondCard.cardElement.classList.remove('revealed')
        flippedCards = []
        isCheckingPair = false
        updateStats()
      }, 1000)
    }

  }
}

function updateStats() {
  document.getElementById('stats').textContent = `${matchedPairs} acertos de ${attempts} tentativas`
}

// Função para reiniciar o jogo
function resetGame() {
  flippedCards = []
  matchedPairs = 0
  attempts = 0
  isCheckingPair = false

  // Desmarca todas as cartas
  cardItems.forEach((item) => (item.matched = false))
  
  // Renderiza novamente e atualiza a pontuação
  renderCards()
  updateStats()
}

function initGame() {
  renderCards()

  // Adiciona o evento de reiniciar o jogo no botão
  document.getElementById('restart').addEventListener('click', resetGame)
}

initGame()