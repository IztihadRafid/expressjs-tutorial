import { Router } from "express";
import { mockProducts } from "../utils/constants.mjs";

const router = Router();
router.get("/api/products", (req,res)=>{
    console.log("headers",req.headers.cookie)
    console.log("headersCookie",req.cookies)
    console.log("signedCookie:",req.signedCookies.TokenKey)
    if(req.cookies.TokenKey && req.cookies.TokenKey === "TokenValue") return res.send(mockProducts)
    return res.send({mess: "unauthorized"})
})
export default router