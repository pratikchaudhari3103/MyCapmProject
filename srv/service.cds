using { india.db.master as master, india.db.transaction as transaction } from '../db/datamodel';

service CatalogService @(path:'CatalogService') @(requires:'authenticated-user') {

    entity businesspartner as projection on master.businesspartner;
    entity address as projection on master.address;
    entity product as projection on master.product;
    entity poitems as projection on transaction.poitems;
    entity purchaseorder as projection on transaction.purchaseorder;

    entity worker @(restrict:[
        {
            grant:['READ'],
            to :'Viewer',
            where:'Gender=$user.Gender'
        },
         {
            grant:['READ','WRITE'],
            to :'Admin',
        }
    ])
     as projection on master.worker;

}