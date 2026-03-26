import express from 'express'
import routes from './routes/index.mjs';
import cookieParser, { signedCookie } from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 8082
app.use(express.json())
app.use(cookieParser("secretKey"))
app.use(routes)


app.get("/", (req, res, ) => {
    res.cookie("TokenKey", "TokenValue", {maxAge: 60000,signed:true})
    res.status(201).send({ msg: "hello base url" })
})



app.listen(PORT, () => {
    console.log(`Running on Port:  ${PORT}`)
})