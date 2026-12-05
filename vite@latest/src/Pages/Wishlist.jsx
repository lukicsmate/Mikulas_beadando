import WishListHeader from "../Components/WishList/Header"
import NewWish from "../Components/WishList/NewWish"
import AllWishes from "../Components/WishList/AllWishes"
import { useEffect, useState } from "react";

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
    const [wishes, setWishes] = useState(()=>{  
        const savedWishes = localStorage.getItem("wishes");
        return savedWishes ? JSON.parse(savedWishes) : initialGifts;
    })
    useEffect(()=>{localStorage.setItem("wishes",JSON.stringify(wishes)),[wishes]})
    function addWish(formData,isGood) {
        const newWish = {
            id: crypto.randomUUID(),
            childName: formData.nev,
            giftName: formData.ajandek,
            category: formData.kategoria,
            isGood,
            isPacked: false,
        };
        setWishes((prev) => [...prev,newWish])
    }
    
    
        

    function togglePacked(id) {
        setWishes((prev) =>
            prev.map((wish) =>
                wish.id === id
                    ? { ...wish, isPacked: !wish.isPacked }
                    : wish
            )
        );
    }

    function DeletePress(id){
        setWishes((prev)=>
            prev.filter(wish=>wish.id !== id)
        )
        
    }

    const packedCount = wishes.filter((wish) => wish.isPacked).length;

    return(
        <>
            <WishListHeader/>
            <div className="wishlist-layout">
                <NewWish onAddWish={addWish} ArrLength={wishes.length} PackedCount={packedCount}/>
                <AllWishes wishes={wishes} onTogglePacked={togglePacked} onDeletePress={DeletePress}/>
            </div>
        </>
    )
    
}
