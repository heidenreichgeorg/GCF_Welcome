// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + appends pre-formatted transaction to sheetFile + WRITE ALL + (UNLOCK) + LOGOUT

// pops last transaction if empty transaction is given: REMOVES LAST TXN from DB




const debugFlag=false;
const debugAuth=false;
const debugFlagReport=false;

import type { NextApiRequest, NextApiResponse } from 'next'
import { createTransport  } from "nodemailer"

import  { formatTXN  } from '../../modules/compile'
import { currentHash, timeSymbol } from '../../modules/login'
import  { init,localhost,setSession,signIn } from '../../modules/serverSession'
import  { symbolic } from '../../modules/writeModule'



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
      if(debugFlag) console.log("0060 BOOK.handler query="+JSON.stringify(req.query));

      let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module
          
      if(debugFlag) console.log("0062 BOOK.handler config="+jConfig.bucket);

      if(req.body) {       
        reqBody = req.body;
        partner = req.body.partner ; // GH20250112
        client =  req.body.client;
        year = req.body.year;
        const query:JSON = <JSON><unknown> { "ext":"JSON", "partner":partner, "client":client, "year":year  }
        // GH20250112
        if(debugFlag) console.log("0064 BOOK.handler "+JSON.stringify(query));
               

        signIn(jConfig,query,req.socket.remoteAddress,res,bookTransaction); 

      }
      else {
        console.log("0065 BOOK.handler  NO VALID req.body");
        res.json({ id: '0123', code : "NO VALID req.body"});
      }
    }
    else {
      console.log("0063 BOOK.handler  NO VALID req.query");
      res.json({ id: '0123', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("0061 BOOK.handler  NO VALID req");
    res.json({ id: '0123', code : "NO VALID req"});
  }
}


function bookTransaction(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    let arrTransaction = formatTXN(session,reqBody);
  
    if(debugFlag) {
      if(arrTransaction) console.log("0608 app.post BOOK bookTransaction txn="+JSON.stringify(arrTransaction));
      else console.dir("0609 app.post BOOK bookTransaction EMPTY txn");
    }

    if(debugFlagReport) console.log("0610 app.post BOOK config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {

          if(debugFlagReport) console.log("0612 app.post BOOK jTXN('"+(arrTransaction?JSON.stringify(arrTransaction.join(';')):"---")+"')");

          // modifies session object and stores it under new sessionId          
          session = bookSheet(session,arrTransaction,currentHash(client,year));

          console.log("0614 BOOK bookTransaction will send "+JSON.stringify(session));
          
          fbSendMail(session).then(()=>{console.log("0658 app.post SENT "+sessionId);  });
                
          /*

          write to local file

          let serverAddr = localhost();
          // async
          save2Bucket(jData,session,partner,client,year)
              .then(result => { 
                if(res) {          
                    res.json({url:serverAddr+'/LATEST', partner, client, year, 'result':result  }) // dummy call
                    if(debugFlagReport) console.log("0614 app.post save2Bucket-> "+JSON.stringify(result));
                }
              });
  
            */
          
        } else {
            result="NO SESSION ID";
            console.log("0615 app.post BOOK NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("0617 app.post BOOK NO EXISTING session for "+sessionId);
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
              if(debugFlagReport) console.dir("1450 sheets.bookSheet ENTER "+JSON.stringify(tBuffer)+" into "+session.sheetName+ " for ("+client+","+year+") with "+numLines+" lines in sheet ");
              
              // GH20230401
              if(!tBuffer || tBuffer.length==0) {
                if(debugFlagReport) console.dir("1451 sheets.bookSheet SAVE NO booking statement tBuffer ("+client+","+year+") #"+numLines);
                session.sheetCells.pop();
              } else {
                  // add hash
                  if(parseInt(tBuffer[0])>0) tBuffer[0]=(""+symbolic(tBuffer.join(''))); 

                  numLines = session.sheetCells.push(tBuffer); 

                  session.time=timeSymbol();
                  session.id=nextSessionId;

                  if(debugFlagReport) console.dir("1452 sheets.bookSheet APPEND  "+JSON.stringify(tBuffer)+" to ("+client+","+year+") #"+numLines);

                          
                  if(debugFlag) {
                      console.log("1454 sheets.bookSheet NEW keys="+JSON.stringify(Object.keys(session.sheetCells).map((i)=>(session.sheetCells[i][0]))));
                  }

                  setSession(session);

                  if(debugFlagReport) console.dir("1456 sheets.bookSheet SET SESSION  "+session.id + " "+session.client + " "+session.year + " --> "+JSON.stringify(Object.keys(session)));
                  
              }
              
          }
          else if(debugFlagReport) console.dir("1453 sheets.bookSheet SAVE NO DATA ("+client+","+year+")") ;
      }
      else if(debugFlag) console.log("1455 sheets.bookSheet SAVE NO sheetName"+session.id);
  }
  else if(debugFlag) console.log("1457 sheets.bookSheet SAVE NO session");

  return session;
}



async function fbSendMail(session: any) {
  
    

    const jSMTPConnect = {
      host: "smtp.strato.de",
      port: 465,
      secureConnection: true,
      ssl: true,
      auth: {
        user: 'txnmailer@bexar.de',
        pass: process.env.txnMailer
      }  
    };

    // CREDENTIALS
    if(debugAuth) console.log("0660 fbSendMail createTransport "+JSON.stringify(jSMTPConnect));


    var transporter = createTransport(jSMTPConnect);

    try {
            await transporter.verify();
            if(debugFlag) console.log("0662 fbSendMail Server is ready to take our messages");

        } catch (err) {
            console.error("0661 fbSendMail Verification failed:", err);
    }
    
    var mailOptions = {
      from: '"TXNService" <webmaster@bexar.de>',
      to: 'txnmailer@bexar.de',
      subject: session.id,
      text: JSON.stringify(session)+'\n \n \n'
    };
    
    transporter.sendMail(mailOptions, function(err, info){
        if (err) {
            console.log('0661 Message error: ' + err.toString());
            throw err;
        }
        if(debugFlag) console.log('0664 Message sent: ' + info.response);

        transporter.close();
    })

}


const nodemailer = require('nodemailer');


function sendMail(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
  
    if(debugFlag) {
      if(session) console.log("0648 app.post SEND sendMail id="+sessionId+" session=#"+JSON.stringify(session.length));
      else console.dir("0649 app.post SEND sendMail EMPTY txn");
    }

    if(debugFlagReport) console.log("0650 app.post SEND config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let client = session.client;
    let year   = session.year;
    
    if(client && year) {
        
        if(sessionId ) {
         
            let serverAddr = localhost();

            fbSendMail(session).then(()=>{console.log("0658 app.post SENT "+sessionId);  });
                
            console.log("0654 app.post SENT "+sessionId);  

        } else {
            result="NO SESSION ID";
            console.log("0655 app.post SEND NO sessionId");
        }        
    } else {
        result="NO EXISTING SESSION";
        console.log("0657 app.post SEND NO EXISTING session for "+sessionId);
    }        
  
    return session;
}

