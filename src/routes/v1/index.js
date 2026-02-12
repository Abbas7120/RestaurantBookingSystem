const express=require('express')
const { menuController } = require('../../controller')
const router=express.Router()

router.get("/menus",menuController.menuService)
module.exports=router