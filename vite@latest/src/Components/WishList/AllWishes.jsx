import { useState } from "react";


export default function AllWishes({wishes, onTogglePacked, onDeletePress}) {
    const [NevKereses, SetNevKereses] = useState("");
    const [AjandekKereses, SetAjandekKereses] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const NevSearchTerm = NevKereses.trim().toLocaleLowerCase("hu");
    const AjandekSearchTerm = AjandekKereses.trim().toLocaleLowerCase("hu")
    const filteredWishes = wishes.filter((wish) => {
        const matchesSearch = (!NevSearchTerm || wish.childName.toLocaleLowerCase("hu").includes(NevSearchTerm)) &&
        (!AjandekSearchTerm || wish.giftName.toLocaleLowerCase("hu").includes(AjandekSearchTerm))
        const matchesStatus = statusFilter === "all" ||
            (statusFilter === "packed" && wish.isPacked) ||
            (statusFilter === "waiting" && !wish.isPacked) || 
            (statusFilter === "isGood" && wish.isGood) ||
            (statusFilter === "isNotGood" && !wish.isGood);
 
    return matchesSearch && matchesStatus;
    });

    

    return(
        <section className="wishes-panel">
            <div className="wishes-toolbar">
                <input className="wishes-search" type="text" name="NevKereses" placeholder="Keresés névre..." value={NevKereses} onChange={(event) => SetNevKereses(event.target.value)}/>
                <button className="wish-filter wish-filter-all" type="button" aria-pressed={statusFilter === "all"} onClick={() => setStatusFilter("all")}>Összes</button>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "packed"} onClick={() => setStatusFilter("packed")}>Becsomagolva</button>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "waiting"} onClick={() => setStatusFilter("waiting")}>Várakozik</button>
                <input className="wishes-search" type="text" name="AjandekKereses" placeholder="Keresés ajandekra..." value={AjandekKereses} onChange={(event) => SetAjandekKereses(event.target.value)}/>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "isGood"} onClick={() => setStatusFilter("isGood")}>Jó gyerek</button>
                <button className="wish-filter" type="button" aria-pressed={statusFilter === "isNotGood"} onClick={() => setStatusFilter("isNotGood")}>Nem jó gyerek</button>
            </div>
            <div className="wish-cards">
                {filteredWishes.length === 0 ? (<p className="wishes-empty">Még nincs kívánság a listán.</p>)
                 : filteredWishes.map((wish)=>(
                 <article className="wish-card" key={wish.id}>
                        <div className="wish-card-details">
                            <h3>{wish.childName}</h3>
                            <p>{wish.giftName} <span>({wish.category})</span></p>
                            <span className={`wish-good-badge ${wish.isGood ? "is-good" : "is-naughty"}`}>
                                {wish.isGood ? "Jó gyerek" : "Virgácsot kap"}
                            </span>
                        </div>
                        <button type="button" className={`wish-status ${wish.isPacked ? "is-packed" : "is-waiting"}`} onClick={()=>onTogglePacked(wish.id)}>
                            {wish.isPacked ? "Becsomagolva" : "Csomagolásra vár"}
                        </button>
                        <button type="button" className="wish-delete" aria-label={`${wish.childName} kívánságának törlése`}title="Kívánság törlése" onClick={() => onDeletePress(wish.id)}>
                           X
                        </button>
                    </article>
                ))}
            </div>
        </section>
    )
    
}
