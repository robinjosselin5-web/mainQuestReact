import { useState } from "react";
import type { FoodItem } from "../types/FoodItem";

interface MenuItemProps {
    foodItems: FoodItem;
}

function MenuItem({ foodItems }: MenuItemProps) {

    const {itemName, description, foodImage, price } = foodItems;

    const [isFavorite, setIsFavorite] = useState(foodItems.isFavorite);

    const handleClickFavorite = () => {
        if (isFavorite === true) {
            setIsFavorite(false);
        } else {
            setIsFavorite(true);
        }
    };

    
    return (
        <section className="itemContainer">
            <figure className="imgContainer">
            {/* the image will receive the url src from the props */}
            <img src={foodImage} alt={itemName} />
            <figcaption>
                {/* the h2 will receive the item name from the props */}
                <h2>{itemName}</h2>
                {/* the p will receive the item description from the props */}
                <p>{description}</p>
            </figcaption>
            </figure>
            {/* the span will receive the item price from the props */}
            <aside>{price} EUR</aside>

            {/* the button to play with the isFavorite state:
                    - onClick, will toggle the isFavorite state,
                    - content will be conditionally rendered as "❤️" or "🖤", depending on the value of isFavorite
                */}
            <button className="btn btn-success text-2xl" type="button" onClick={handleClickFavorite}>{isFavorite ? <>🖤</> : <>❤️</>}</button>
        </section>
  );
}

export default MenuItem;