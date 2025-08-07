const conn = require("../../db.js");

exports.savecategory = (name) => {
  return new Promise((resolve, reject) => {
    conn.query("INSERT INTO category VALUES('0', ?)", [name], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.viewcategory = () => {
  return new Promise((resolve, reject) => {
    conn.query("SELECT * FROM category", (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.deletecategory = (cid) => {
  return new Promise((resolve, reject) => {
    conn.query("DELETE FROM category WHERE cid = ?", [cid], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.searchcategory = (name) => {
  return new Promise((resolve, reject) => {
    conn.query("SELECT * FROM category WHERE name LIKE ?", [`%${name}%`], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.getCategoryById = (cid) => {
  return new Promise((resolve, reject) => {
    conn.query("SELECT * FROM category WHERE cid = ?", [cid], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.updatecategory = (cid, name) => {
  return new Promise((resolve, reject) => {
    conn.query("UPDATE category SET name = ? WHERE cid = ?", [name, cid], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

//product section started
exports.getcategory=(()=>{
    return new Promise((resolve,reject)=>{
        conn.query("select * from category",(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.saveproduct=((...saveprod)=>{
    return new Promise((resolve,reject)=>{
        conn.query("insert into product values('0',?,?)",[...saveprod],(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.viewprod=(()=>{
    return new Promise((resolve,reject)=>{
        conn.query("select p.pid,p.pname,c.name from product p join category c on p.cid=c.cid",(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.getupcateprod=(()=>{
    return new Promise((resolve,reject)=>{
        conn.query("select * from category",(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.getproduct=((pid)=>{
    return new Promise((resolve,reject)=>{
        conn.query("select * from product where pid=?",[pid],(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.finalupdateproduct=((...saveupdateproduct)=>{
    return new Promise((resolve,reject)=>{
        conn.query("update product set pname=?,cid=? where pid=?",[...saveupdateproduct],(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

exports.deleteproduct=((pid)=>{
    return new Promise((resolve,reject)=>{
        conn.query("delete from product where pid=?",[pid],(err,result)=>{
            if(err)
            {
                reject(err)
            }else{
                resolve(result);
            }
        })
    })
})