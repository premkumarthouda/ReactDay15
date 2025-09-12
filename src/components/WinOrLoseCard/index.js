// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, isWonGame, isLosseGame, onClickPlayAgain} = props

  return (
    <div className="won-container">
      <div className="won-card-container">
        <div>
          <img
            src={
              isWonGame
                ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
            }
            className="won-game"
            alt="win or lose"
          />
        </div>
        <div className="won-items">
          <h1 className="won-heading">
            {isLosseGame ? 'You Lose' : null}
            {isWonGame ? 'You Won' : null}
          </h1>
          <p className="won-para">{isLosseGame ? 'Score' : 'Best Score'}</p>
          <p className="won-score">
            {isLosseGame ? `${score}/12` : null}
            {isWonGame ? <p className="won-score">12/12</p> : null}
          </p>
          <button className="btn-play" onClick={onClickPlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    </div>
  )
}
export default WinOrLoseCard
