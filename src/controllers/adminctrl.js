const modal = require("../model/adminmodel.js");

exports.Navbars = (req, res) => {
  res.render("Navbar.ejs");
};

exports.AddCategory = (req, res) => {
  res.render("Addcategory.ejs", { msg: "" });
};

exports.savecategory = (req, res) =>{
  const { name } = req.body;
  modal.savecategory(name)
    .then(() => {
      res.render("Addcategory.ejs", { msg: "Category saved successfully..." });
    })
    .catch((err) => console.log(err));
};

exports.viewcategory = (req, res) => {
  modal.viewcategory()
    .then((result) => {
      res.render("Viewcategory.ejs", { viewcate: result });
    })
    .catch((err) => {
      console.log(err);
      res.render("Viewcategory.ejs", { viewcate: [] });
    });
};

exports.deletecategory = (req, res) => {
  const cid = req.query.id;
  modal.deletecategory(cid)
    .then(() => modal.viewcategory())
    .then((displaycate) => {
      res.render("Viewcategory.ejs", { viewcate: displaycate });
    })
    .catch((err) => console.log(err));
};

exports.searchcategory = (req, res) => {
  const name = req.query.name;
  modal.searchcategory(name)
    .then((resultcategory) => res.send(resultcategory))
    .catch((err) => console.log(err));
};

exports.updatecategory = (req, res) => {
  const cid = req.query.id;
  modal.getCategoryById(cid)
    .then((result) => {
      res.render("updatecategory.ejs", { category: result[0] });
    })
    .catch((err) => console.log(err));
};

exports.saveupdatecate = (req, res) => {
  const { cid, name } = req.body;
  modal.updatecategory(cid, name)
    .then(() => modal.viewcategory())
    .then((displaycate) => {
      res.render("Viewcategory.ejs", { viewcate: displaycate });
    })
    .catch((err) => console.log(err));
};


//products
exports.addproduct=((req,res)=>{
    let getcate=modal.getcategory();
     getcate.then((getcate)=>{
      res.render("Addproduct.ejs",{getca:getcate,msg:""});
     }).catch((err)=>{
        console.log(err);
     })
   
})

exports.saveproduct=((req,res)=>{
 let {pname,cid}=req.body;
 let saveprod=modal.saveproduct(pname,cid);
     saveprod.then((savepro)=>{
     let getcate=modal.getcategory();
     getcate.then((getcate)=>{
      res.render("Addproduct.ejs",{getca:getcate,msg:"Product saved successfully..."});
     }).catch((err)=>{
        console.log(err);
     })
   
     }).catch((err)=>{
        console.log(err);
     })
});


exports.viewproduct=((req,res)=>{
   let viewpro=modal.viewprod();
       viewpro.then((viewprod)=>{
       res.render("Viewproduct.ejs",{viewpro:viewprod});
       }).catch((err)=>{
        console.log(err);
       })
})

exports.updateprod=((req,res)=>{
    let updatecatepro=modal.getupcateprod();
    let pid=req.query.pid;
    let getproduct=modal.getproduct(pid);
        getproduct.then((productupdate)=>{
          updatecatepro.then((upprodcate)=>{
         res.render("updateproduct.ejs",{updatecate:upprodcate,prod:productupdate});
        }).catch((err)=>{
            console.log(err);
        })
        }).catch((err)=>{
            console.log(err);
        })
       
})

exports.finalupdateprod=((req,res)=>{
    let {pname,cid,pid}=req.body;
    let finalupproduct=modal.finalupdateproduct(pname,cid,pid);
        finalupproduct.then((finalproduct)=>{
        let viewpro=modal.viewprod();
            viewpro.then((viewprod)=>{
            res.render("Viewproduct.ejs",{viewpro:viewprod});
       }).catch((err)=>{
        console.log(err);
       })
        }).catch((err)=>{
            console.log(err);
        })

})

exports.deleteproduct=((req,res)=>{
     let pid=req.query.pid;
     let delprod=modal.deleteproduct(pid);
         delprod.then((re)=>{
          let viewpro=modal.viewprod();
          viewpro.then((viewprod)=>{
          res.render("Viewproduct.ejs",{viewpro:viewprod});
          }).catch((err)=>{
          console.log(err);
          })
         }).catch((err)=>{
            console.log(err);
         })
})