import { mockUser } from "./constants.mjs";

export const resolveIndexByUserId = (req, res, next) => {
    const { body, params: { id } } = req;
    const parsedId = parseInt(id);
    if (isNaN(parsedId)) return res.sendStatus(400);
    const findIndexUser = mockUser.findIndex(user => user.id === parsedId);
    if (findIndexUser === -1) return res.sendStatus(404);
    req.findIndexUser = findIndexUser;
    next();
}