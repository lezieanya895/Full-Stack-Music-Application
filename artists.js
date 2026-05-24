const express=require('express');
const router=express.Router();//create a mini app that handles routes
const artistController=require('../controllers/artistController');
router.get('/',artistController.getAll);
router.get('/:id',artistController.getID);
router.post('/',artistController.create);
router.put('/:id',artistController.update);
router.delete('/:id',artistController.remove);

module.exports=router; //export contents so server.js can use it