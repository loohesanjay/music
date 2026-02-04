function Album({ title, cover, song, lyrics }) {
  return (
    <div className="album">
      <img src={cover} alt={title} />
      <div className="album-info">
        <h2>{title}</h2>

        <audio controls>
          <source src={song} type="audio/mpeg" />
          Your browser does not support audio.
        </audio>

        <div className="lyrics">
          <h3>Lyrics</h3>
          <p>{lyrics}</p>
        </div>
      </div>
    </div>
  )
}

export default Album
