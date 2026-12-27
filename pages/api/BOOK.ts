// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + appends pre-formatted transaction to sheetFile + WRITE ALL + (UNLOCK) + LOGOUT

// pops last transaction if empty transaction is given: REMOVES LAST TXN from DB



// leaks credentials
const debugBOOK=false;

import type { NextApiRequest, NextApiResponse } from 'next'
import { createTransport  } from "nodemailer"

import  { formatTXN  } from '../../modules/compile'
import { currentHash, timeSymbol } from '../../modules/login'
import  { setSession,signIn } from '../../modules/serverSession'
import  { symbolic } from '../../modules/writeModule'
import { jMakeConnection } from "../../modules/txnMailer"
import { D_History } from '@/modules/terms';



// data that can be computed synchronously
let reqBody:String[] | null;

let partner = ""; // GH20250112
let client = "";
let year="";


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if(debugBOOK) console.log("\n3000 BOOK.handler");
  if(req) {

    if(req.query) {       
      if(debugBOOK) console.log("\n3040 BOOK.handler query="+JSON.stringify(req.query));

          
      if(req.body) {       
        reqBody = req.body;
        partner = req.body.partner ; // GH20250112
        client =  req.body.client;
        year = req.body.year;
        const query:JSON = <JSON><unknown> { "ext":"JSON", "partner":partner, "client":client, "year":year  }
        // GH20250112
        if(debugBOOK) console.log("3080 BOOK.handler "+JSON.stringify(query));
               
        // read from eMail
        signIn(null,query,req.socket.remoteAddress,res,bookTransaction); 
        console.log("BOOK OK *******");

      }
      else {
        console.log("3065 BOOK.handler  NO VALID req.body");
        console.log("BOOK FAILED *******");
        res.json({ id: '3065', code : "NO VALID req.body"});
      }
    }
    else {
      console.log("3063 BOOK.handler  NO VALID req.query");
      console.log("BOOK FAILED *******");
      res.json({ id: '3063', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("3061 BOOK.handler  NO VALID req");
    console.log("BOOK FAILED *******");
    res.json({ id: '3061', code : "NO VALID req"});
  }
}


function bookTransaction(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    let arrTransaction = formatTXN(session,reqBody);
  
    if(debugBOOK) {
      if(arrTransaction) console.log("3608 app.post BOOK bookTransaction txn="+JSON.stringify(arrTransaction));
      else console.dir("3609 app.post BOOK bookTransaction EMPTY txn");
    }

    if(debugBOOK) console.log("3610 app.post BOOK config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {

           if(debugBOOK) console.log("3612 app.post BOOK jTXN('"+(arrTransaction?JSON.stringify(arrTransaction.join(';')):"---")+"')");

           // modifies session object and stores it under new sessionId    
           session = bookSheet(session,arrTransaction,currentHash(client,year));

           if(session.generated) session.generated[D_History]=["bookTransaction"];
           if(session.generated) session.generated={}; // GH20261226

           console.log("3614 BOOK bookTransaction will send "+Object.keys(session).join(','))
          
           fbSendMail(session).then(()=>{console.log("0658 app.post SENT "+sessionId);  });
                          
          
        } else {
            result="NO SESSION ID";
            console.log("3615 app.post BOOK NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("3617 app.post BOOK NO EXISTING session for "+sessionId);
    }        
  
    return session;
}


function bookSheet(session:any,tBuffer:string[]|null,nextSessionId:String) {

  if(session) {
      if(session.sheetName) {
          let client = session.client;
          let year = session.year;

          if(client && year && session.sheetCells) {

              var numLines = session.sheetCells.length;
              if(debugBOOK) console.dir("3450 sheets.bookSheet ENTER "+JSON.stringify(tBuffer)+" into "+session.sheetName+ " for ("+client+","+year+") with "+numLines+" lines in sheet ");
              
              // GH20230401
              if(!tBuffer || tBuffer.length==0) {
                if(debugBOOK) console.dir("3451 sheets.bookSheet SAVE NO booking statement tBuffer ("+client+","+year+") #"+numLines);
                session.sheetCells.pop();
              } else {
                  // add hash
                  if(parseInt(tBuffer[0])>0) tBuffer[0]=(""+symbolic(tBuffer.join(''))); 

                  numLines = session.sheetCells.push(tBuffer); 

                  session.time=timeSymbol();
                  session.id=nextSessionId;

                  if(debugBOOK) console.dir("3452 sheets.bookSheet APPEND  "+JSON.stringify(tBuffer)+" to ("+client+","+year+") #"+numLines);

                          
                  if(debugBOOK) {
                      console.log("3454 sheets.bookSheet NEW keys="+JSON.stringify(Object.keys(session.sheetCells).map((i)=>(session.sheetCells[i][0]))));
                  }

                  setSession(session);

                  if(debugBOOK) console.dir("3456 sheets.bookSheet SET SESSION  "+session.id + " "+session.client + " "+session.year + " --> "+JSON.stringify(Object.keys(session)));
                  
              }
              
          }
          else if(debugBOOK) console.dir("3453 sheets.bookSheet SAVE NO DATA ("+client+","+year+")") ;
      }
      else if(debugBOOK) console.log("3455 sheets.bookSheet SAVE NO sheetName"+session.id);
  }
  else if(debugBOOK) console.log("3457 sheets.bookSheet SAVE NO session");

  return session;
}



export async function fbSendMail(session: any) {
  
    
    const jSMTPConnect = jMakeConnection("smtp.strato.de",465);

    /*
    const jSMTPConnect1 = {
      host: "smtp.strato.de",
      port: 465,
      secureConnection: true,
      ssl: true,
      auth: {
        user: process.env.txnPostbox,
        pass: process.env.txnMailer
      }  
    };
    */

    // CREDENTIALS
    if(debugBOOK) console.log("3660 fbSendMail createTransport "+JSON.stringify(jSMTPConnect));


    var transporter = createTransport(jSMTPConnect);

    try {
            await transporter.verify();
            if(debugBOOK) console.log("3662 fbSendMail Server is ready to take our messages");

        } catch (err) {
            console.error("3661 fbSendMail Verification failed:", err);
    }
    
    var mailOptions = {
      from: process.env.txnSender,
      to: process.env.txnPostbox,
      subject: session.year,
      text: JSON.stringify(session)+'\n \n \n'
    };
    
    transporter.sendMail(mailOptions, function(err, info){
        if (err) {
            console.log('3661 Message error: ' + err.toString());
            throw err;
        }
        if(debugBOOK) console.log('3664 Message sent: ' + info.response);

        transporter.close();
    })

}


const nodemailer = require('nodemailer');

/*
function sendMail(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
  
    if(debugBOOK) {
      if(session) console.log("3648 app.post SEND sendMail id="+sessionId+" session=#"+JSON.stringify(session.length));
      else console.dir("3649 app.post SEND sendMail EMPTY txn");
    }

    if(debugBOOK) console.log("3650 app.post SEND config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {
         
            let serverAddr = localhost();

            if(session.generated) session.generated[D_History]=["sendMail"];

            fbSendMail(session).then(()=>{console.log("0658 app.post SENT "+sessionId);  });
                
            console.log("3654 app.post SENT "+sessionId);  

        } else {
            result="NO SESSION ID";
            console.log("3655 app.post SEND NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("3657 app.post SEND NO EXISTING session for "+sessionId);
    }        
  
    return session;
}
*/
