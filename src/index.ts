import { Context, Hono } from "hono";
import { serve } from "@hono/node-server";


type Transaction = {
    id: number;
    description: string;
    amount: number;
    type: "income" | "expense";
}

let transactions: Transaction[] = [
    {
        id: 1,
        description: "Salary",
        amount: 1000,
        type: "income"
    },
    {
        id: 2,
        description: "Rent",
        amount: 500,
        type: "expense"
    },
    {
        id: 3,
        description: "Groceries",
        amount: 200,
        type: "expense"
    }
];

const app = new Hono();

// Callbacks funcion como parametro, el primero la ruta, el segundo una función "c" que es el contexto de la petición
// c es un objeto que tiene propiedades como request, response, params, query, etc.


app.get("/transactions", (c: Context) => {
    return c.json(transactions);
});

app.get("/transactions/:id", (c) => {
    const id = parseInt(c.req.param("id"))
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
        return c.json(transaction);
    }
    return c.text("Transaction not found", 404);
});

app.post("/transactions", async (c) => {
    const body = await c.req.json();

    const newTransaction: Transaction = {
        id: transactions.length + 1,
        description: body.description,
        amount: body.amount,
        type: body.type
    }
    transactions.push(newTransaction);
    return c.json(newTransaction, 201);
});

/*
app.put("/transactions/:id", async (c) => {
    const id = parseInt(c.req.param("id"))
    const body = await c.req.json();
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
        transaction.description = body.description;
        transaction.amount = body.amount;
        transaction.type = body.type;
        return c.json(transaction);
    }
    return c.text("Transaction not found", 404);
});
*/

app.put("/transactions/:id", async (c) => {
    const id = parseInt(c.req.param("id"))
    const body = await c.req.json();

    const transactionIndex = transactions.findIndex(t => t.id === id);

    if (transactionIndex === -1) {
        return c.text("Transaction not found", 404);
    }
    const updateTransaction = {
        ...transactions[transactionIndex],
        description: body.description ?? transactions[transactionIndex].description,
        amount: body.amount ?? transactions[transactionIndex].amount,
        type: body.type ?? transactions[transactionIndex].type
    }

    transactions[transactionIndex] = updateTransaction;
    return c.json(updateTransaction);
});


app.delete("/transactions/:id", (c) => {
    const id = parseInt(c.req.param("id"))
    const transactionIndex = transactions.findIndex(t => t.id === id);
    if (transactionIndex === -1) {
        return c.text("Transaction not found", 404);
    }
    
    transactions.splice(transactionIndex, 1)
    return c.text("Transaction deleted", 200);
});


serve({ fetch: app.fetch, port: 3000 }, () => {
    console.log("Server is running on port http://localhost:3000");
});
