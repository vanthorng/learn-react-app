function TopicList({ topics }) {
  return (
    <ul className="topic-list">
      {topics.map((topic) => (
        <li key={topic}>{topic}</li>
      ))}
    </ul>
  )
}

export default TopicList
