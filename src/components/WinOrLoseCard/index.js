// Write your code here.
import './index.css'

const WinOrLoseCard = () => {
  return (
    <div className="won-container">
      <div className="won-card-container">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"
            className="won-game"
          />
        </div>
        <div className="won-items">
          <h1 className="won-heading">You Win</h1>
          <p className="won-para">Best Score</p>
          <p className="won-score">12/12</p>
          <button className="btn-play">Play Again</button>
        </div>
      </div>
    </div>
  )
}
export default WinOrLoseCard
