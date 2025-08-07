function ajaxsearch(str) {
  let xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      let responsedata = this.responseText;
      let jsonob = JSON.parse(responsedata);

      let tblbody = document.getElementById("tblbody");
      tblbody.innerHTML = "";

      jsonob.forEach((item, index) => {
        let row = document.createElement("tr");

        let col = document.createElement("td");
        col.innerHTML = index + 1;
        row.appendChild(col);

        col = document.createElement("td");
        col.innerHTML = item.name;
        row.appendChild(col);

        col = document.createElement("td");
        col.innerHTML = `<a href="/updatecate?id=${item.cid}" class="btn btn-sm btn-warning">Update</a>`;
        row.appendChild(col);

        col = document.createElement("td");
        col.innerHTML = `<a href="/deletecate?id=${item.cid}" class="btn btn-sm btn-danger">Delete</a>`;
        row.appendChild(col);

        tblbody.appendChild(row);
      });

      // Optional: handle empty results
      if (jsonob.length === 0) {
        tblbody.innerHTML = `<tr><td colspan="4" class="text-center text-danger">No categories found</td></tr>`;
      }
    }
  };
  xhttp.open("GET", `/searchcate?name=${str}`, true);
  xhttp.send();
}
