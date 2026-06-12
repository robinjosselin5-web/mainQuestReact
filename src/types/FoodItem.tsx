export type link = string | undefined;

export interface FoodItem {
    id: number;
    itemName: string;
    description: string;
    foodImage: link;
    price: number;
    isFavorite: boolean;
}