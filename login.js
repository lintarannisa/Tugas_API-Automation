const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

let token;

describe("Module Login", function () {
    it("Valid Login", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username: "belajarbareng",
          password: "belajarbareng",
        }),
      }
    );

    //assert bawaan 
    assert.strictEqual(response.status, 200);

    //modul chai
    //expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
    console.log(data);
    expect(data.message).to.eql("Login successful");

    // Simpan Token
    token = data.token;
    console.log(token);
  });

  it("Get User", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        method : "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      }
    );

    //  assert.strictEqual(response.status, 200);
    expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
    console.log(data);
    expect(data.users).to.be.an("array");
  });

it("Add User Positve", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        method : "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
         body: JSON.stringify({
          username: "lintest",
          age: "21",
        }),
      }
    );
    //assert bawaan 
    assert.strictEqual(response.status, 201);

    //modul chai
    //expect(response.status).to.equal(201);

    // Mencetak Response Body
    const data = await response.json();
    console.log(data);
    expect(data.message).to.eql("User successfully added. Hi lintest!");
    expect(data.username).to.eql("lintest");
    expect(data.age).to.eql("21");

    // Simpan Token
    //token = data.token;
    //console.log(token);
  });

  it("Add User Negative", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        method : "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          username: "",
          age: "",
            }),
        }
    );

    //assert bawaan 
     assert.notStrictEqual(response.status, 200);
     

    //modul chai
    //expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
    console.log(data);
    expect(data.username).to.eql("");
    expect(data.age).to.eql("");
    // Simpan Token
    //token = data.token;
    //console.log(token);
  });

});