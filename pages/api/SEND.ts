// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + appends pre-formatted transaction to sheetFile + WRITE ALL + (UNLOCK) + LOGOUT

// pops last transaction if empty transaction is given: REMOVES LAST TXN from DB




const debugFlag=true;
const debugFlagReport=true;

import type { NextApiRequest, NextApiResponse } from 'next'
import { fbSendMail } from './BOOK'
import  { init,localhost,signIn } from '../../modules/serverSession'
import  { save2Bucket } from '../../modules/writeModule'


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
      if(debugFlag) console.log("0890 WRITE.handler query="+JSON.stringify(req.query));

      let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module
          
      if(debugFlag) console.log("0892 WRITE.handler config="+jConfig.bucket);

      if(req.body) {       
        reqBody = req.body;
        partner = req.body.partner ; // GH20250112
        client =  req.body.client;
        year = req.body.year;
        const query:JSON = <JSON><unknown> { "ext":"JSON", "partner":partner, "client":client, "year":year  }
        // GH20250112
        if(debugFlag) console.log("0894 WRITE.handler "+JSON.stringify(query));

        // read from file
        signIn(jConfig,query,req.socket.remoteAddress,res,sendFile); 
        console.log("SEND OK *******");

      }
      else {
        console.log("0895 WRITE.handler  NO VALID req.body");
        console.log("SEND FAILED *******");
        res.json({ id: '0895', code : "NO VALID req.body"});
      }
    }
    else {
      console.log("0897 WRITE.handler  NO VALID req.query");
      console.log("SEND FAILED *******");
      res.json({ id: '0897', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("0861 WRITE.handler  NO VALID req");
    console.log("SEND FAILED *******");
    res.json({ id: '0861', code : "NO VALID req"});
  }
}





function writeFile(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
  
    if(debugFlag) {
      if(session) console.log("0838 app.post WRITE writeFile id="+sessionId+" session=#"+JSON.stringify(session.length));
      else console.dir("0839 app.post WRITE writeFile EMPTY txn");
    }

    if(debugFlagReport) console.log("0840 app.post WRITE config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let partner= session.partner;
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {
         
            
            

              // write to local file

              let serverAddr = localhost();
              // async
              save2Bucket(jData,session,partner,client,year)
                  .then(result => { 
                    if(res) {          
                        res.json({url:serverAddr+'/LATEST', partner, client, year, 'result':result  }) // dummy call
                        if(debugFlagReport) console.log("0814 app.post save2Bucket-> "+JSON.stringify(result));
                    }
                  });
      
             
            console.log("0844 app.post SENT "+sessionId);  

        } else {
            result="NO SESSION ID";
            console.log("0845 app.post WRITE NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("0847 app.post WRITE NO EXISTING session for "+sessionId);
    }        
  
    return session;
}



function sendFile(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
    if(debugFlag) {
      if(session) console.log("0848 SEND sendFile id="+sessionId+" session=#"+JSON.stringify(session.length));
      else console.dir("0849 SEND sendFile EMPTY txn");
    }

    if(debugFlagReport) console.log("0850 SEND sendFile config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let partner= session.partner;
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {
         
            
          fbSendMail(session).then(()=>{console.log("0858 SEND sendFile SENT "+sessionId);  });            

        } else {
            result="NO SESSION ID";
            console.log("0855 SEND sendFile NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("0857 SEND sendFile NO EXISTING session for "+sessionId);
    }        
  
    return session;
}





