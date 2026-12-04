import { useState } from "react"
import ProgressBar from 'react-bootstrap/ProgressBar';
const initialFormData = {
    nev: '',
    ajandek:'',
    kategoria:''
}
export default function NewWish({onAddWish}) {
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

    const handleReset = () => {
        setFormData(initialFormData)
    }
    const now = 100;
    return (
        <div className="wishlist-sidebar">
                <section className="wish-form-card">
                    <h2>Új kívánság hozzáadása</h2>
                    <form className="wish-form" onSubmit={handleSubmit} onReset={handleReset}>
                        <input type="text" name="nev" placeholder="Gyermek neve: [ pl. Kiss Anna ]" value={formData.nev} onChange={handleChange}/>
                        <input type="text" name="ajandek" placeholder="Kívánt ajándék: [ pl. LEGO készlet ]" value={formData.ajandek} onChange={handleChange}/>
                        <input type="text" name="kategoria" placeholder="Kategória: [ Játék v ]" value={formData.kategoria} onChange={handleChange}/>
                        <label className="good-child-label">
                            <input type="checkbox" name="isJoGyerek" checked={isJoGyerek} onChange={HandleCheckBox}/>
                            {isJoGyerek ? "Jo" : "Rosz"} gyerek volt idén
                        </label>
                        <input className="wish-submit" type="submit" value="+  Hozzáadás a listához"/>
                    </form>
                </section>

                <section className="workshop-card">
                    <h2>Műhely statisztika</h2>
                    <p>Összes kívánság: {} db <span aria-hidden="true">|</span> Becsomagolva: {} db</p>
                    <ProgressBar className="workshop-progress" now={now} label={`${now}% kész`}/>
                </section>
        </div>
    );
}