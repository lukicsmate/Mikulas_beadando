import { useEffect, useState } from "react"
import ProgressBar from 'react-bootstrap/ProgressBar';
const initialFormData = {
    nev: '',
    ajandek:'',
    kategoria:''
}
export default function NewWish({onAddWish,ArrLength,PackedCount}) {
    const [isJoGyerek,SetIsJoGyerek] = useState(true)
    const [formData, setFormData] = useState(initialFormData)
    function HandleCheckBox() {
        SetIsJoGyerek((prev)=> !prev)
        
    }
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onAddWish(formData,isJoGyerek)
        setFormData(initialFormData)
        SetIsJoGyerek(true)
        console.log(formData)
    }
    const packingLeft = ArrLength-PackedCount
    useEffect(()=>{
        document.title= `Mikulás Kivánságlista  (${packingLeft!==0?packingLeft:'Minden ajándék kész!'} hátra)`
    },[packingLeft])
    const handleReset = () => {
        setFormData(initialFormData)
    }
    const now = Math.round(Number(PackedCount / ArrLength) * 100);
    return (
        <div className="wishlist-sidebar">
                <section className="wish-form-card">
                    <h2>Új kívánság hozzáadása</h2>
                    <form className="wish-form" onSubmit={handleSubmit} onReset={handleReset}>
                        <input type="text" name="nev" placeholder="Gyermek neve: [ pl. Kiss Anna ]" value={formData.nev} onChange={handleChange} required/>
                        <input type="text" name="ajandek" placeholder="Kívánt ajándék neve..." value={formData.ajandek} onChange={handleChange} required/>
                        <select name="kategoria" value={formData.kategoria} onChange={handleChange} required>
                            <option value="" disabled>Válassz kategóriát...</option>
                            <option value="Játék">Játék</option>
                            <option value="Könyv">Könyv</option>
                            <option value="Édesség">Édesség</option>
                            <option value="Elektronika">Elektronika</option>
                            <option value="Ruha">Ruha</option>
                            <option value="Sport">Sport</option>
                            <option value="Társasjáték">Társasjáték</option>
                            <option value="Plüss">Plüss</option>
                            <option value="Kreatív hobbi">Kreatív hobbi</option>
                            <option value="Zene">Zene</option>
                            <option value="Élmény">Élmény</option>
                            <option value="Egyéb">Egyéb</option>
                        </select>
                        <label className="good-child-label">
                            <input type="checkbox" name="isJoGyerek" checked={isJoGyerek} onChange={HandleCheckBox}/>
                            {isJoGyerek ? "Jo" : "Rosz"} gyerek volt idén
                        </label>
                        <input className="wish-submit" type="submit" value="+  Hozzáadás a listához"/>
                    </form>
                </section>

                <section className="workshop-card">
                    <h2>Műhely statisztika</h2>
                    <p>Összes kívánság: {ArrLength} db <span aria-hidden="true">|</span> Becsomagolva: {PackedCount} db</p>
                    <div className="workshop-progress-wrapper">
                        <ProgressBar className="workshop-progress" now={now}/>
                        <span className="workshop-progress-label">{isNaN(now)?'0':now}% kész</span>
                    </div>
                </section>
        </div>
    );
}
