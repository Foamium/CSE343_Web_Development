const request = require("supertest"); 
const app = require("./app"); 

test("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/healt"); //s
     expect(res.statusCode).toBe(200); 
});