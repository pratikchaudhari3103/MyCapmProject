const cds = require('@sap/cds');
const { SELECT, INSERT, UPDATE, DELETE } = require('@sap/cds/lib/ql/cds-ql');
const { worker } = cds.entities("india.db.master");

const NewCQLService = function (srv) {
    //read data from table
    srv.on("READ", "readWorker", async (req, res) => {
        var result = [];
        result = await cds.tx(req).run(SELECT.from(worker).where({ "firstName": "Saurabh" }))
        return result;
    })

  srv.on("CREATE", "insertWorker", async (req) => {
    try {

        const returnData = await cds.transaction(req).run(
            INSERT.into(worker).entries(req.data)
        );

        return returnData;

    } catch (err) {
        req.error(500, "Error occurred: " + err.toString());
    }
});

srv.on("UPDATE","updateWorker",async(req)=>{
    let returnData = await cds.transaction(req).run([
        UPDATE(worker).set({
            firstName:req.data.firstName
        }).where({ID:req.data.ID}),
        UPDATE(worker).set({
            lastName:req.data.lastName
        }).where({ID:req.data.ID})
    ]).then((resolve,reject)=>{
        if(typeof(resolve)!==undefined){
            return req.data;
        }else{
            return req.error("500","There was error")
        }
    }).catch(err=>{
        req.error("500","below error occured"+err.toString())
    });
    return returnData;
});

srv.on("DELETE","deleteWorker",async(req)=>{
    let returnData = await cds.transaction(req).run([
        DELETE.from(worker).where(req.data)
    ]).then((resolve,reject)=>{
        if(typeof(resolve)!==undefined){
            return req.data;
        }else{
            return req.error("500","There was error")
        }
    }).catch(err=>{
        req.error("500","below error occured"+err.toString())
    });
    return returnData;
})

}
module.exports = NewCQLService;
