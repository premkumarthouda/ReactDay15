// Write your code here.

import './index.css'

const NavBar = props => {
  const {score, topScore, isWonGame, isLosseGame} = props
  return (
    <div className="nav-container">
      <div className="nav-items">
        <div className="navbar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            className="logo"
            alt="emoji logo"
          />
          <h1 className="nav-para">Emoji Game</h1>
        </div>
        <div className="score-container">
          {isWonGame || isLosseGame ? null : (
            <div className="para-containers">
              <p className="Score">Score: {score}</p>
              <p className="Score">Top Score: {topScore}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default NavBar
