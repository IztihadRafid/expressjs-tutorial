import { Router } from "express";
import { checkSchema, matchedData, query, validationResult } from "express-validator";
import { mockUser } from "../utils/constants.mjs";
import { createUserValidationSchema } from "../utils/validationSchema.mjs";
import { resolveIndexByUserId } from "../utils/middlewares.mjs";
const router = Router();

router.get("/api/users", query("filter").isString().notEmpty().isLength({ min: 3, max: 10 }).withMessage("must be atleast 3 characters and max 10"), (req, res) => {

    const result = validationResult(req)
    console.log(result)
    const { query: { filter, value } } = req;
    if (!filter && !value) return res.send(mockUser);
    if (filter && value) return res.send(mockUser.filter(user => user.username.includes(value)))
    res.send(mockUser)
})

// get user by id
router.get("/api/users/:id", resolveIndexByUserId, (req, res) => {
    const { findIndexUser } = req;
    const findUser = mockUser[findIndexUser]
    if (!findUser) return res.sendStatus(404);
    return res.send(findUser)
})


// POST METHOD
router.post("/api/users",
    checkSchema(createUserValidationSchema),
    (req, res) => {
        const result = validationResult(req)
        console.log(result)
        if (!result.isEmpty()) return res.status(400).send({ errors: result.array() })
        const data = matchedData(req);

        const newUser = { id: [mockUser.length - 1].id + 1, ...data }
        mockUser.push(newUser)
        return res.status(201).send(newUser)
    })

// PUT METHOD
router.put("/api/users/:id", resolveIndexByUserId, (req, res) => {
    const { body, params: { id }, findIndexUser } = req;
    mockUser[findIndexUser] = { id: mockUser[findIndexUser].id, ...body };
    return res.sendStatus(200)
})


// patch
router.patch("/api/users/:id", resolveIndexByUserId, (req, res) => {
    const { body, params: { id }, findIndexUser } = req
    mockUser[findIndexUser] = { ...mockUser[findIndexUser], ...body };
    return res.sendStatus(200)
})


// Delete
router.delete("/api/users/:id", resolveIndexByUserId, (req, res) => {
    const { params: { id }, findIndexUser } = req;
    mockUser.splice(findIndexUser, 1);
    return res.sendStatus(200)

})

export default router