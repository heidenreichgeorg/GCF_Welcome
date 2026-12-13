// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + appends pre-formatted transaction to sheetFile + WRITE ALL + (UNLOCK) + LOGOUT

// pops last transaction if empty transaction is given: REMOVES LAST TXN from DB




const debugFlag=true;
const debugFlagReport=true;
const debugAuth=true;

import type { NextApiRequest, NextApiResponse } from 'next'
import { createTransport  } from "nodemailer"

import { strSymbol,timeSymbol } from '../../modules/login'
import  { init,localhost,setSession,signIn } from '../../modules/serverSession'



// data that can be computed synchronously
let reqBody:String[] | null;
let sessionTime="";
let nextSessionId= "";
let partner = ""; // GH20250112
let client = "";
let year="";


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if(req) {

    if(req.query) {       
      if(debugFlag) console.log("0090 SEND.handler query="+JSON.stringify(req.query));

      let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module
          
      if(debugFlag) console.log("0092 SEND.handler config="+jConfig.bucket);

      if(req.body) {       
        reqBody = req.body;
        partner = req.body.partner ; // GH20250112
        client =  req.body.client;
        year = req.body.year;
        const query:JSON = <JSON><unknown> { "ext":"JSON", "partner":partner, "client":client, "year":year  }
        // GH20250112
        if(debugFlag) console.log("0094 SEND.handler "+JSON.stringify(query));
        sessionTime=timeSymbol();
        nextSessionId= strSymbol(sessionTime+client+year+sessionTime);

        signIn(jConfig,query,req.socket.remoteAddress,res,sendMail); 

      }
      else {
        console.log("0095 SEND.handler  NO VALID req.body");
        res.json({ id: '0123', code : "NO VALID req.body"});
      }
    }
    else {
      console.log("0097 SEND.handler  NO VALID req.query");
      res.json({ id: '0123', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("0061 SEND.handler  NO VALID req");
    res.json({ id: '0123', code : "NO VALID req"});
  }
}


function sendMail(session:any, res:NextApiResponse<any>,jData:any) {
  
    let sessionId = session.id; 
    
  
    if(debugFlag) {
      if(session) console.log("0648 app.post SEND sendMail id="+sessionId+" session=#"+JSON.stringify(session.length));
      else console.dir("0649 app.post SEND sendMail EMPTY txn");
    }

    if(debugFlagReport) console.log("0650 app.post SEND config("+JSON.stringify(jData)+")");

    var result="SERVER BOOKED";
    
    let partner= session.partner;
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



const nodemailer = require('nodemailer');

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
      subject: 'Mr. Watson -- come here',
      text: JSON.stringify(session.sheetCells)+'\n \n \n'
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



