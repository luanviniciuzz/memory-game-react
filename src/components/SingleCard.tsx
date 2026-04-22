import "./SingleCard.css"

interface Card {
    src: string;
    id: number;
    matched: boolean;
}

interface SingleCardProps {
  card: Card
  handleChoice: (card: Card) => void
  flipped: boolean
  disabled: boolean
}

export default function SingleCard({card, handleChoice, flipped, disabled}: SingleCardProps){

    const handleClick = () => {
        if(!disabled){
            handleChoice(card)
        }
    }

    return(
        <div className="card">
            <div className={flipped ? "flipped" : ""}>
                <img className="front" src={card.src} alt="card front"/>
                <img 
                    className="back"
                    src={"/img/cover.png"}
                    onClick={handleClick}
                    alt="card back"
                />
            </div>
        </div>
    )

}