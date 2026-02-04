import Album from './components/Album'

function App() {
  return (
    <div className="container">
      <h1>Music Portfolio</h1>

      <Album
        title="First Song"
        cover="/images/cover1.jpg"
        song="/music/song1.mp3"
        lyrics={`This is the first line
This is the second line
And this is the chorus 🎶`}
      />

      <Album
        title="Second Song"
        cover="/images/cover2.jpg"
        song="/music/song2.mp3"
        lyrics={`Second song lyrics
Line 2
Line 3`}
      />

      <Album
        title="Third Song"
        cover="/images/cover3.jpg"
        song="/music/song3.mp3"
        lyrics={`Third song lyrics
More lines
And the chorus 🎵`}
      />
    </div>
  )
}

export default App
