const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/save",(req, res) =>{
                           
                      const url = "mongodb+srv://harshaspatil15_db_user:3eHBUNGn2xqRRtZ2@cluster0.bkesmod.mongodb.net/?appName=Cluster0";
                      const con = new MongoClient(url);

                    con.connect()
                        .then(() => {
                      const db = con.db("mc30dec25");
                      const coll = db.collection("person");
                      const doc = { name:req.body.name,mood:req.body.mood,comment:req.body.comment};
                      coll.insertOne(doc)
                      .then(response=>{
                                           res.send(response);
                                           con.close();
                                              })
                    .catch(error =>{
                                         res.send(error);
                                      });
       });
});

app.listen(9000, () =>{ console.log("ready to serve @ 9000");});

