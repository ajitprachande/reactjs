function CharacterCard({ Character, OneWord = "best play" }) {
    return (
        <>
            <article style={{ border: "1px solid #c0b7b7", borderRadius: "1em", padding: "2em", width: "200px" }}>
                <h2>{Character.id}.{Character.name}</h2>
                <p>{Character.role}</p>
                <p>{Character.gender}</p>
                <p>{Character.family}</p>
                <code>{OneWord}</code>
            </article>
        </>
    )
}
export default CharacterCard;