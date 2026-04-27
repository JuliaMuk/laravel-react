import { useEffect, useState } from 'react'
import Card from '../Card/Card'
import './Grid.css'

export default function Grid() {
    const [cards, setCards] =useState([]);
    useEffect(() => {
        fetch('/index')
            .then(response => response.json()) 
            .then(json=> setCards(json.cards))   
            .catch(error => console.error('Error:', error));
    }, [])

    return (
        <div className='grid'>
            {
                cards.map((item) => (
                    <Card
                        url={item.url}
                        key={item.id}
                        id={item.id}

                    />
                ))
            }
        </div>
    )
}