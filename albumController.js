const db=require('../db'); //import database

const getAll=(req,res)=>{
    db.all('SELECT * FROM albums',[],(err,rows)=>{//run SQL //all means return many rows
        if(err)
            return res.status(500).json({error:err.message});//if theres an error print it 
            res.status(200).json(rows);
    });
};
const getID=(req,res)=>{
    const id=req.params.id;//parse id from URL
    db.get('SELECT * FROM albums WHERE albumID=?',[id],(err,row)=>{//get means return one row
        if(err)return res.status(500).json({error:err.message});
        if(!row)return res.status(404).json({error:'Album not Found'});
        res.status(200).json(row);
    })
};
const create=(req,res)=>{
    const {albumname,release,numListens,artistID}=req.body
    db.run('INSERT INTO albums(albumname,numListens,release,artistID) VALUES(?,?,?,?)',
        [albumname,numListens,release,artistID],
        function (err){//must use because of 'this'keyword
            if(err) return res.status(500).json({error:err.message});
            res.status(201).json({albumID:this.lastID});
        
});
};
const update=(req,res)=>{
    const id=req.params.id;
    const {albumname,numListens,release,artistID}=req.body
    db.run('UPDATE albums SET albumname=?,numListens=?,release=?,artistID=? WHERE albumID=?',
        [albumname,numListens,release,artistID,id],
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({updated:this.changes});
});
};
const remove=(req,res)=>{
    const id=req.params.id;
    db.run('DELETE FROM albums WHERE albumID=?',[id],//get means return one row
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({deleted:this.changes});
});
};
module.exports={getAll,remove,update,getID,create};