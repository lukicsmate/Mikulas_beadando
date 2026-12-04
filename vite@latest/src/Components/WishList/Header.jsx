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
        const finishDate = new Date(2026, 11, 6).getTime();
        const updateCountdown = () => {
            const remainingTime = Math.max(0, finishDate - Date.now());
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