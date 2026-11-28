import './venue.css'
const shows = [
    { id: 1, title: "Battle of the Blackwater", time: "Night", winner: "House Lannister" },
    { id: 2, title: "Battle of the Bastards", time: "Day", winner: "House Stark" },
    { id: 3, title: "Battle of Castle Black", time: "Night", winner: "Night's Watch" },
    { id: 4, title: "Battle of Winterfell", time: "Night", winner: "The Living" },
]

const name = "Jon Snow"

function BattleCard() {
    return (
        <>
            <section className='grid'>
                {shows.map((show) => (
                    <article className='card'>
                        <span className='time'>{show.time}</span>
                        <h2 className='title'>{show.title}</h2>
                        <div className='footer'>
                           <span>Winner:</span><br />
                            <span>{show.winner}</span>
                        </div>
                    </article>

                ))}
            </section>
        </>
    )
}
export default BattleCard;