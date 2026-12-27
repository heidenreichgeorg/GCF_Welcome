// violates confidentials secrecy
const debugFlagAUTH=false;

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'

import {fetchLatestEmail } from '../../modules/txnMailer'
import { strSymbol,timeSymbol } from '../../modules/login'
import {  init, startSessionJSON } from '../../modules/serverSession'

let config:string|null;


// data that can be computed synchronously
let reqBody:String[] | null;

var partner:string|string[]|undefined;
var client:string|string[]|undefined;
var year:string|string[]|undefined;
let sessionTime="";
let nextSessionId= "";


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  console.log("\n5000 EMAIL.handler "+JSON.stringify(req.query));
  sessionTime=timeSymbol();
  nextSessionId= strSymbol(sessionTime+client+year+sessionTime);

  let jConfig =  init(process.argv) as any; 

  if(req && req.query && req.socket) {       
    
      partner = req.query.partner;
      client =  req.query.client;
      year = req.query.year;
      const query:JSON = <JSON><unknown> { 'ext':'JSON', 'partner':partner, 'client':client, 'year':year  }
      console.log("    5010 EMAIL.handler "+JSON.stringify(query));

      
      receiveEmails(query,res,jConfig);

      console.log("EMAIL OK *******");


  }
  else {
    console.log("EMAIL FAILED *******");
    res.json({ id: '5001', code : "NO VALID QUERY"})
  }
}


async function receiveEmails(session:any, res:NextApiResponse<any>,jData:any) {

    let strSession = await fetchLatestEmail(session.client, session.year );

    console.log("5200 EMAIL received #"+strSession.length);

    try {

       let session = JSON.parse(strSession)
      
       console.log("5210 EMAIL parsed "+JSON.stringify(session).substring(0,40));

       startSessionJSON(session,res); // send session to res
    }
    catch(e) {
        res.json({ id: '5201', code : "NO VALID QUERY"})
    }

}