export default function Entry(props) {
    return (
        <article>
            <img src={props.img} id="article-img"></img>
            <div className="article-info">
                <span>{props.place}</span>
                <a href={props.dir}>View on Google Maps</a>
                <h2>{props.tourney}</h2>
                <p>{props.desc}</p>
            
            </div>
        </article>
    )
}