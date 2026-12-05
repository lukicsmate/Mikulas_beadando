import { useEffect, useState } from "react";

export default function WishListHeader() {
    const [isHavazik, setIsHavazik] = useState(false);
    const [days, setDays] = useState(0);
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    function handleClick() {
        setIsHavazik((previous) => !previous);
    }

    useEffect(() => {
        const updateCountdown = () => {
            const now = new Date();
            let finishDate = new Date(now.getFullYear(), 11, 24);
            if(finishDate <= now) finishDate.setFullYear(finishDate.getFullYear() + 1);
            const remainingTime = finishDate.getTime() - now.getTime();
            setDays(Math.floor(remainingTime / (1000 * 60 * 60 * 24)));
            setHours(Math.floor((remainingTime / (1000 * 60 * 60)) % 24));
            setMinutes(Math.floor((remainingTime / (1000 * 60)) % 60));
            setSeconds(Math.floor((remainingTime / 1000) % 60));
        };
        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header>
            <h1>Mikulás Digitális Kívánságlistája</h1>
            <button onClick={handleClick}>
                Havazás: {isHavazik ? "Be" : "Ki"}
            </button>
            <p>
                {days}:{hours}:{minutes}:{seconds}
            </p>
        </header>
    );
}
