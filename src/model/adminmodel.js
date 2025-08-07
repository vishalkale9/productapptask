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
