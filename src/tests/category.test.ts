import { 
  createCategory, 
  deleteCategoryById, 
  deleteCategoryByName, 
  listCategories, 
  addTodosInCategory, 
  deleteTodosInCategory, 
  changeCategoryName, 
  getCategoryById 
} from "../todo.services.ts/catagory.service.js";
import { connectDB, disconnectDB, prisma } from "../db/prisma_db";
import { createTodo } from "../todo.services.ts/todo.service";

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await disconnectDB();
});

beforeEach(async () => {
  await prisma.todos.deleteMany();
  await prisma.categories.deleteMany();
});

describe("Category Service", () => {

  test("create category and list categories", async () => {
    const c = await createCategory("Work");
    const all = await listCategories();

    expect(all.find(cat => cat.id === c.id)).toBeDefined();
    expect(c).toEqual(expect.objectContaining({
      id: c.id,
      name: "Work"
    }));
  });

  test("get category by id", async () => {
    const c = await createCategory("Home");
    const fetched = await getCategoryById(c.id);

    expect(fetched).toBeDefined();
    expect(fetched).toEqual(expect.objectContaining({
      id: c.id,
      name: "Home"
    }));
  });

  test("change category name", async () => {
    const c = await createCategory("OldName");
    const updated = await changeCategoryName("NewName", c.id);

    expect(updated).toBeDefined();
    expect(updated.name).toBe("NewName");
  });

  test("delete category by name", async () => {
    const c = await createCategory("DeleteMe");
    const deleted = await deleteCategoryByName("DeleteMe");

    expect(deleted).toBeDefined();
    expect(deleted?.id).toBe(c.id);

    const fetched = await getCategoryById(c.id);
    expect(fetched).toBeNull();
  });

  test("delete category by id", async () => {
    const c = await createCategory("DeleteById");
    const deleted = await deleteCategoryById(c.id);

    expect(deleted).toBeDefined();
    expect(deleted?.id).toBe(c.id);

    const fetched = await getCategoryById(c.id);
    expect(fetched).toBeNull();
  });

  test("add todos to category", async () => {
    const c = await createCategory("TodoCat");
    const t1 = await createTodo("T1", "Desc1");
    const t2 = await createTodo("T2", "Desc2");

    const todos = await addTodosInCategory(c.id, [t1.id, t2.id]);

    expect(todos.length).toBe(2);
    expect(todos.map(t => t.id)).toEqual(expect.arrayContaining([t1.id, t2.id]));
  });

  test("delete todos from category", async () => {
    const c = await createCategory("DelTodoCat");
    const t1 = await createTodo("T1", "Desc1");
    const t2 = await createTodo("T2", "Desc2");

    await addTodosInCategory(c.id, [t1.id, t2.id]);
    const todos = await deleteTodosInCategory(c.id, [t1.id]);

    expect(todos.length).toBe(1);
  });

});
