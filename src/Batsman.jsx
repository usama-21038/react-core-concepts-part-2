import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingles = () => {       
        setRuns(runs + 1);
    }

    const handleFour = () => {
        setRuns(runs + 4);
    }

    const handleSix = () => {
        setRuns(runs + 6);
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
    }

    return(
        <div>
            <h2>Player: Bangla Batsman</h2>
            <p><small>Sixes: {sixes}</small></p>
           {
           runs>50 && <p>Your Score: 50</p>
        }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}