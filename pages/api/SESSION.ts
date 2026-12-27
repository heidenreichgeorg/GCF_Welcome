// violates confidentials secrecy
const debugSESSION=true;

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'


import { currentHash } from '../../modules/login'
import {  init, signIn, startSessionJSON } from '../../modules/serverSession'


let config = null;

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  console.log("\n8000 SESSION.handler req.query="+JSON.stringify(req.query));

  let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module

  console.log("8010 SESSION.ts argv="+process.argv+"  jConfig="+JSON.stringify(jConfig));

  if(req && req.query && req.socket) {       
      
      const { partner, client, year, auth } = req.query;
      const query:JSON = <JSON><unknown> { 'partner':partner, 'client':client, 'year':year, 'auth':auth  }
      console.log("8012 SESSION.ts handler "+JSON.stringify(query)+" jConfig="+JSON.stringify(jConfig));
    
      // NO sign-in login authenticate
      if(auth==currentHash(""+client+(""+partner),year)) {


        // read from eMail
        signIn(null,query,req.socket.remoteAddress,res,startSessionJSON); 
        if(debugSESSION) console.log("8014 good authentication "+JSON.stringify(req.query));
        console.log("SESSION OK *******");

      } else  {

        if(debugSESSION) console.log("8005 no match "+JSON.stringify(query));
        if(debugSESSION) console.log("8005 wrong authentication "+JSON.stringify(req.query));
        console.log("SESSION FAILED *******");

        res.json({ id: '8001', code : "NO VALID AUTH"})
      }
  }
  else {
    console.log("SESSION FAILED *******");
    res.json({ id: '8003', code : "NO VALID QUERY"})
  }
}


