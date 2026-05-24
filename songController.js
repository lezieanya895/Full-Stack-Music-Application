const db=require('../db'); //import database

const getAll=(req,res)=>{
    db.all('SELECT * FROM songs',[],(err,rows)=>{//run SQL //all means return many rows
        if(err)
            return res.status(500).json({error:err.message});//if theres an error print it 
            res.status(200).json(rows);
    });
};
const getID=(req,res)=>{
    const id=req.params.id;//parse id from URL
    db.get('SELECT * FROM songs WHERE songID=?',[id],(err,row)=>{//get means return one row
        if(err)return res.status(500).json({error:err.message});
        if(!row)return res.status(404).json({error:'song not Found'});
        res.status(200).json(row);
    })
};
const create=(req,res)=>{
    const {songname,release,albumID}=req.body
    db.run('INSERT INTO songs(songname,release,albumID) VALUES(?,?,?)',
        [songname,release,albumID],
        function (err){//must use because of 'this'keyword
            if(err) return res.status(500).json({error:err.message});
            return res.status(201).json({songID:this.lastID});
        
});
};
const update=(req,res)=>{
    const id=req.params.id;
    const {songname,release,albumID}=req.body
    db.run('UPDATE songs SET songname=?,release=?,albumID=? WHERE songID=?',
        [songname,release,albumID,id],
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({updated:this.changes});
});
};
const remove=(req,res)=>{
    const id=req.params.id;
    db.run('DELETE FROM songs WHERE songID=?',[id],//get means return one row
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({deleted:this.changes});
});
};
module.exports={getAll,remove,update,getID,create};