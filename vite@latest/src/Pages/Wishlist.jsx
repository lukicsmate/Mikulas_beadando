import WishListHeader from "../Components/WishList/Header"
import NewWish from "../Components/WishList/NewWish"
import AllWishes from "../Components/WishList/AllWishes"
import { useState } from "react";

const initialGifts = [
 {
 id: 1,
 childName: 'Kiss Anna',
 giftName: 'LEGO Téli falu készlet',
 category: 'Játék',
 isGood: true,
 isPacked: true
 },
 {
 id: 2,
 childName: 'Nagy Bence',
 giftName: 'Harry Potter díszkiadás',
 category: 'Könyv',
 isGood: true,
 isPacked: false
 }
];

export default function WishListPage() {
    const [wishes, setWishes] = useState(initialGifts)
    function addWish(formData,isGood) {
        const newWish = {
            id: wishes.length+1,
            childName: formData.nev,
            giftName: formData.ajandek,
            category: formData.kategoria,
            isGood,
            isPacked: false,
        };
        setWishes((prev) => [...prev,newWish])
    }
    return(
        <>
            <WishListHeader/>
            <div className="wishlist-layout">
                <NewWish onAddWish={addWish}/>
                <AllWishes wishes={wishes}/>
            </div>
        </>
    )
    
}