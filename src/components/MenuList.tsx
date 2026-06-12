import MenuItem from './MenuItem';
import type { FoodItem } from "../types/FoodItem";

interface MenuListProps {
    foodList: FoodItem[];
}

function MenuList({ foodList }: MenuListProps) {

//   console.log(foodList);

    return (
        <>
            {/* render a MenuItem component for each element of the foodItems array */}
            {
                foodList.map((element) => (
                    <MenuItem key={element.id} foodItems={element} />
                ))
            }
        </>
    );
}

export default MenuList;