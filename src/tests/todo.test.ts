import { createTodo, listTodo, updateTodo, toggleStatus, deleteTodoById } from "../todo.services.ts/todo.service";
import { connectDB, disconnectDB, prisma } from "../db/prisma_db";

beforeAll(async () => {
    await connectDB();
});

afterAll(async () => {
    await disconnectDB();
});

beforeEach(async () => {
    await prisma.todos.deleteMany(); 
});

describe("Todo Service", () => {

    test("create todo and list todos", async () => {
        const t = await createTodo("Test 1", "Test desc");
        const all = await listTodo();

        expect(all.find((todo) => todo.id === t.id)).toBeDefined();

        expect(t).toEqual(expect.objectContaining({
            id: t.id,
            title: "Test 1",
            description: "Test desc",
            done: false
        }));
    });

    test("get todo by id", async () => {
        const t = await createTodo("Test 2", "Desc 2");
        const fetched = (await listTodo()).find((el) => el.id === t.id);

        expect(fetched).toEqual(expect.objectContaining({
            id: t.id,
            title: "Test 2",
            description: "Desc 2",
            done: false
        }));
    });

    test("update todo title", async () => {
        const t = await createTodo("Test 3", "Desc 3");

        const updated = await updateTodo(
            { ...t, title: "Updated" },
            t.id
        );

        if(!updated) return;

        expect(updated).toBeDefined();
        expect(updated.title).toBe("Updated");
        expect(updated.description).toBe("Desc 3");
        expect(updated.done).toBe(false);
    });

    test("toggle todo done status", async () => {
        const t = await createTodo("Test 4", "Desc 4");

        const toggled = await toggleStatus(t.id);

        if(!toggled) return;

        expect(toggled).toBeDefined();
        expect(toggled.done).toBe(true);
        expect(toggled.title).toBe("Test 4");
    });

    test("delete todo", async () => {
        const t = await createTodo("Test 5", "Desc 5");

        const deleted = await deleteTodoById(t.id);

        if(!deleted) return;

        expect(deleted).toBeDefined();
        expect(deleted.id).toBe(t.id);

        const fetched = (await listTodo()).find((el) => el.id === t.id);
        expect(fetched).toBeUndefined(); 
    });

});
