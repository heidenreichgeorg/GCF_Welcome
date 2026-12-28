// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + appends pre-formatted transaction to sheetFile + WRITE ALL + (UNLOCK) + LOGOUT

// pops last transaction if empty transaction is given: REMOVES LAST TXN from DB




const debugFlag=true;


import type { NextApiRequest, NextApiResponse } from 'next'
import { fbSendMail } from './BOOK'
import { D_History } from "../../modules/terms"
import  { init, signIn, startSessionJSON } from '../../modules/serverSession'
import { bucketDownload } from '../../modules/plainFileIO'

// data that can be computed synchronously
let reqBody:String[] | null;

let partner = ""; // GH20250112
let client = "";
let year="";


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if(req) {

    if(req.query) {       
      if(debugFlag) console.log("\n6090 READFILE.handler query="+JSON.stringify(req.query));

      let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module
          
      if(debugFlag) console.log("6092 READFILE.handler config="+jConfig.bucket);

      if(req.body) {       
        reqBody = req.body;
        partner = req.body.partner ; // GH20250112
        client =  req.body.client;
        year = req.body.year;
        const query:JSON = <JSON><unknown> { "ext":"JSON", "partner":partner, "client":client, "year":year  }
        // GH20250112
        if(debugFlag) console.log("6094 READFILE.handler "+JSON.stringify(query));

        // read from file
        // GH20261227 with proper config object, signIn() gets latest session from file 
        const jConfig={  'root':process.env.localPath,  'bucket':process.env.localFile}
        signIn(jConfig,query,req.socket.remoteAddress,res,sendMail); 
        console.log("READFILE OK *******");


        
      }
      else {
        console.log("6095 READFILE.handler  NO VALID req.body");
        console.log("READFILE FAILED *******");
        res.json({ id: '6095', code : "NO VALID req.body"});
      }
    }
    else {
      console.log("6097 READFILE.handler  NO VALID req.query");
      console.log("READFILE FAILED *******");
      res.json({ id: '6097', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("6061 READFILE.handler  NO VALID req");
    console.log("READFILE FAILED *******");
    res.json({ id: '6061', code : "NO VALID req"});
  }
}




/*
function readFileJSONLOCAL(session:any, res:NextApiResponse<any>,jData:any) {

    if(session) {
      let sessionId = session.id; 
      
      if(debugFlag) {
        if(session) console.log("6048 READFILE  id="+sessionId+" session=#"+JSON.stringify(session.length));
        else console.dir("6049 READFILE  EMPTY txn");
      }

      if(debugFlag) console.log("6050 READFILE  config("+JSON.stringify(jData)+")");

      
      let partner= session.partner;
      let client = session.client;
      let year   = session.year;
      
      if(client && year && partner) {

            if(debugFlag) console.log("6052 READFILE client="+client+" partner="+partner+" year="+year);

            bucketDownload(null,partner,client,year,jData,sendMail,res) 
            console.log("READFILE OK ************");

      } else {
          console.log("6057 READFILE sendFile NO EXISTING  client / partner / year for "+sessionId);
      }        
    } else {
        console.log("6055 READFILE sendFile NO EXISTING session ");
    }        
  
    return session;
}
*/

//const nodemailer = require('nodemailer');


function sendMail(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
  
    if(debugFlag) {
      if(session) console.log("6648 app.post SEND sendMail id="+sessionId+" session=#"+JSON.stringify(session).length);
      else console.dir("6649 app.post SEND sendMail EMPTY txn");
    }

    if(debugFlag) console.log("6650 app.post SEND config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {
         

            if(session.generated) session.generated[D_History]=["READFILE"];

            session.subject = year; 

            fbSendMail(session).then(()=>{console.log("6658 app.post SENT "+sessionId);  });
                
            console.log("6654 app.post SENT "+sessionId);  

        } else {
            result="NO SESSION ID";
            console.log("6655 app.post SEND NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("6657 app.post SEND NO EXISTING session for "+sessionId);
    }        
  
    res.json(session);
}





