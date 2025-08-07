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
