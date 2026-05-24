const db=require('../db'); //import database

const getAll=(req,res)=>{
    db.all('SELECT * FROM artists',[],(err,rows)=>{//run SQL //all means return many rows
        if(err)
            return res.status(500).json({error:err.message});//if theres an error print it in json 
            res.status(200).json(rows);
    });
};
const getID=(req,res)=>{
    const id=req.params.id;//parse id from URL
    db.get('SELECT * FROM artists WHERE artistID=?',[id],(err,row)=>{//get means return one row
        if(err)return res.status(500).json({error:err.message});
        if(!row)return res.status(404).json({error:'Artist not Found'});
        res.status(200).json(row);
    })
};
const create=(req,res)=>{
    const {artistname,genre,monthly}=req.body
    db.run('INSERT INTO artists(artistname,genre,monthly) VALUES(?,?,?)',
        [artistname,genre,monthly],
        function (err){//must use because of 'this'keyword
            if(err) return res.status(500).json({error:err.message});
            res.status(201).json({artistID:this.lastID});
        
});
};
const update=(req,res)=>{
    const id=req.params.id;
    const {artistname,genre,monthly}=req.body
    db.run('UPDATE artists SET artistname=?,genre=?,monthly=? WHERE artistID=?',
        [artistname,genre,monthly,id],
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({updated:this.changes});
});
};
const remove=(req,res)=>{
    const id=req.params.id;
    db.run('DELETE FROM artists WHERE artistID=?',[id],//get means return one row
    function(err){
    if(err)return res.status(500).json({error:err.message});
    res.status(200).json({deleted:this.changes});
});
};
module.exports={getAll,remove,update,getID,create};