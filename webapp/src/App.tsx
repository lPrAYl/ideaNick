export const App = () => {
  const ideas = [
    { nick: "cool-idea-nick-1", title: 'Idea1', description: 'Idea1 description...' },
    { nick: "cool-idea-nick-2", title: 'Idea2', description: 'Idea2 description...' },
    { nick: "cool-idea-nick-3", title: 'Idea3', description: 'Idea3 description...' },
    { nick: "cool-idea-nick-4", title: 'Idea4', description: 'Idea4 description...' },
    { nick: "cool-idea-nick-5", title: 'Idea5', description: 'Idea5 description...' },
  ];

  return (
    <div>
      <h1>IdeaNick</h1>
      {ideas.map((idea) => (
        <div key={idea.nick}>
          <h2>{idea.title}</h2>
          <p>{idea.description}</p>
        </div>
      ))}
    </div>
  )
}
