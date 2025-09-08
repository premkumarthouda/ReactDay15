/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'

import NavBar from '../NavBar'

import WinOrLoseCard from '../WinOrLoseCard'

import EmojiCard from '../EmojiCard'

import './index.css'

class EmojiGame extends Component {
  state = {
    score: 0,
    topscore: 0,
    clickedlist: [],
    isWonGame: false,
    islosseGame: false,
  }
  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickedEmoji = id => {
    const {clickedlist, score} = this.state
    const previd = clickedlist.find(each => each.id === id)
    if (!previd) {
      this.setState(prevState => ({score: prevState.score + 1}))
      const newClikcEmoji = {
        id,
        score,
      }
      this.setState(prevState => ({
        clickedlist: [...prevState.clickedlist, newClikcEmoji],
      }))
      this.shuffledEmojisList()
    } else {
      this.setState(prevState => ({
        islosseGame: !prevState.islosseGame,
        topscore: prevState.score,
        score: prevState.score - score,
      }))
      this.shuffledEmojisList()
    }
  }

  render() {
    const {score, topscore, isWonGame, islosseGame} = this.state
    const filterlist = this.shuffledEmojisList()

    return (
      <div>
        <NavBar score={score} topScore={topscore} />
        {isWonGame || islosseGame ? (
          <WinOrLoseCard />
        ) : (
          <div>
            <div>
              <ul className="unorder-list">
                {filterlist.map(each => (
                  <EmojiCard
                    eachDetails={each}
                    key={each.id}
                    onClickedEmoji={this.onClickedEmoji}
                  />
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    )
  }
}
export default EmojiGame
