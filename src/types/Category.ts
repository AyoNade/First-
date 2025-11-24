import { Todo } from "./Todo.js";

export type Category = {
    id: number;
    name: string;
    todos?: Todo[]
}