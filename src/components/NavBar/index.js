// Write your code here.

import './index.css'

const NavBar = props => {
  const {score, topScore} = props
  return (
    <div className="nav-container">
      <div className="nav-items">
        <div className="navbar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            className="logo"
            alt="emoji logo"
          />
          <p className="nav-para">Emoji Game</p>
        </div>
        <div className="score-container">
          <p className="Score">Score: {score}</p>
          <p className="Score">Top Score: {topScore}</p>
        </div>
      </div>
    </div>
  )
}
export default NavBar
