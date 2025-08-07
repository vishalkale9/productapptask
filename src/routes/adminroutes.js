const adminctrl=require("../controllers/adminctrl.js");
const express=require("express");


const router=express.Router();

router.get("/",adminctrl.Navbars);
router.get("/addcategory",adminctrl.AddCategory);
router.post("/savecategory",adminctrl.savecategory);
router.get("/Viewcategory",adminctrl.viewcategory);
router.get("/deletecate",adminctrl.deletecategory);
router.get("/searchcate",adminctrl.searchcategory);
router.get("/updatecate",adminctrl.updatecategory);
router.post("/saveupdatecate",adminctrl.saveupdatecate);
module.exports=router;