import { Author } from "./author";
import { Category } from "./category";

export interface Book {
    id:          number;
    title:       string;
    price:       number;
    description: string;
    image_url:    string;
    category:   Category;
    created_at:  Date;
    updated_at:  Date;
    authors:     Author[];
}
