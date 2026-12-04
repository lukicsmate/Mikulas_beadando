import { useState } from "react";


export default function AllWishes({wishes}) {
    const [NevKereses, SetNevKereses] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const searchTerm = NevKereses.trim().toLocaleLowerCase("hu");
    const filteredWishes = wishes.filter((wish) => {
    const matchesSearch = wish.childName
        .toLocaleLowerCase("hu")
        .includes(searchTerm);
    const matchesStatus = statusFilter === "all" ||
        (statusFilter === "packed" && wish.isPacked) ||
        (statusFilter === "waiting" && !wish.isPacked);

    return matchesSearch && matchesStatus;
    });

    return(
        <section className="wishes-panel">
            <div className="wishes-toolbar">
                <input
                    className="wishes-search"
                    type="text"
                    name="NevKereses"
                    placeholder="Keresés névre..."
                    value={NevKereses}
                    onChange={(event) => SetNevKereses(event.target.value)}
                />
                <button className="wish-filter wish-filter-all" type="button" aria-pressed={statusFilter === "all"} onClick={() => setStatusFilter("all")}>Összes</button>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "packed"} onClick={() => setStatusFilter("packed")}>Becsomagolva</button>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "waiting"} onClick={() => setStatusFilter("waiting")}>Várakozik</button>
            </div>
            <div className="wish-cards">
                {filteredWishes.length === 0 ? (
                    <p className="wishes-empty">Nincs a keresésnek és szűrésnek megfelelő kívánság.</p>
                ) : filteredWishes.map((wish)=>(
                    <article className="wish-card" key={wish.id}>
                        <div className="wish-card-details">
                            <h3>{wish.childName}</h3>
                            <p>{wish.giftName} <span>({wish.category})</span></p>
                            <span className={`wish-good-badge ${wish.isGood ? "is-good" : "is-naughty"}`}>
                                {wish.isGood ? "Jó gyerek" : "Virgácsot kap"}
                            </span>
                        </div>
                        <span className={`wish-status ${wish.isPacked ? "is-packed" : "is-waiting"}`}>
                            {wish.isPacked ? "Becsomagolva" : "Csomagolásra vár"}
                        </span>
                    </article>
                ))}
            </div>
        </section>
    )
    
}