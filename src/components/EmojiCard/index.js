// Write your code here.
import './index.css'
const EmojiCard = props => {
  const {eachDetails, onClickedEmoji} = props
  const {id, emojiName, emojiUrl} = eachDetails
  const onClickEmoji = () => {
    onClickedEmoji(id)
  }
  return (
    <li className="items-container">
      <button className="emoji-btn" onClick={onClickEmoji} type="button">
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}
export default EmojiCard
