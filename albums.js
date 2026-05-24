const express=require('express');
const router=express.Router();//create a mini app that handles routes
const albumController=require('../controllers/albumController');
router.get('/',albumController.getAll);
router.get('/:id',albumController.getID);
router.post('/',albumController.create);
router.put('/:id',albumController.update);
router.delete('/:id',albumController.remove);

module.exports=router; //export contents so server.js can use it