import { Category } from "./Category.js";

export type Todo = {
    id: number;
    title: string;
    description: string;
    createAt: Date;
    updateAt: Date;
    done: boolean;
    // categoryId?: number | null;
    // category?: Category | null;
    categories?: Category[] | null;
}