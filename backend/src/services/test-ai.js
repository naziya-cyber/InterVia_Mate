const { z } = require("zod");


const testSchema = z.object({
    name: z.string(),
    age: z.number()
});

const testJsonSchema = z.toJSONSchema(testSchema);

console.log("========== TEST JSON SCHEMA ==========");
console.log(JSON.stringify(testJsonSchema, null, 2));