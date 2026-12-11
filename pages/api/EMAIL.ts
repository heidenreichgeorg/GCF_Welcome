// violates confidentials secrecy
const debugFlagAUTH=false;

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'

import {fetchLatestEmail } from '../../modules/txnMailer'
import { strSymbol,timeSymbol } from '../../modules/login'
import {  init, signIn } from '../../modules/serverSession'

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
  console.log("1600 EMAIL.handler "+JSON.stringify(req.query));
  sessionTime=timeSymbol();
  nextSessionId= strSymbol(sessionTime+client+year+sessionTime);

  let jConfig =  init(process.argv) as any; 

  if(req && req.query && req.socket) {       
    
      partner = req.query.partner;
      client =  req.query.client;
      year = req.query.year;
      const query:JSON = <JSON><unknown> { 'ext':'JSON', 'partner':partner, 'client':client, 'year':year  }
      console.log("    1610 EMAIL.handler "+JSON.stringify(query));

      
      receiveEmails(query,res,jConfig);
  }
  else res.json({ id: '0123', code : "NO VALID QUERY"})
}
/*

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  console.log("0080 EMAIL.handler "+JSON.stringify(req.query));

  let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module
  console.log("0082 EMAIL.ts argv="+process.argv+"  jConfig="+JSON.stringify(jConfig));

  if(req && req.query && req.socket) {       
      
      const { partner, client, year, auth } = req.query;
      const query:JSON = <JSON><unknown> { 'partner':partner, 'client':client, 'year':year, 'auth':auth  }
      console.log("0084 EMAIL.ts handler "+JSON.stringify(query)+" jConfig="+JSON.stringify(jConfig));
    
      // NO sign-in login authenticat
      if(auth==currentHash(""+client+(""+partner),year)) {
        signIn(jConfig,query,req.socket.remoteAddress,res,receiveEmails); 
        if(debugFlagAUTH) console.log("0086 good auth "+JSON.stringify(req.query));
      } else  {

        if(debugFlagAUTH) console.log("0085 no match "+JSON.stringify(query));
        if(debugFlagAUTH) console.log("0085 wrong auth "+JSON.stringify(req.query));

        res.json({ id: '0666', code : "NO VALID AUTH"})
      }
  }
  else res.json({ id: '0123', code : "NO VALID QUERY"})
}
*/

async function receiveEmails(session:any, res:NextApiResponse<any>,jData:any) {

    let strSession = await fetchLatestEmail();

    console.log("0088 EMAIL received #"+strSession.length);

    res.send(strSession); // send the mail back to the caller

}