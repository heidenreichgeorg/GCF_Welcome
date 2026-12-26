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
  console.log("1000 SESSION.handler req.query="+JSON.stringify(req.query));

  let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module

  console.log("1010 SESSION.ts argv="+process.argv+"  jConfig="+JSON.stringify(jConfig));

  if(req && req.query && req.socket) {       
      
      const { partner, client, year, auth } = req.query;
      const query:JSON = <JSON><unknown> { 'partner':partner, 'client':client, 'year':year, 'auth':auth  }
      console.log("1012 SESSION.ts handler "+JSON.stringify(query)+" jConfig="+JSON.stringify(jConfig));
    
      // NO sign-in login authenticate
      if(auth==currentHash(""+client+(""+partner),year)) {


        // read from eMail
        signIn(null,query,req.socket.remoteAddress,res,startSessionJSON); 
        if(debugSESSION) console.log("1014 good auth "+JSON.stringify(req.query));
        console.log("SESSION OK *******");

      } else  {

        if(debugSESSION) console.log("1005 no match "+JSON.stringify(query));
        if(debugSESSION) console.log("1005 wrong auth "+JSON.stringify(req.query));
        console.log("SESSION FAILED *******");

        res.json({ id: '1001', code : "NO VALID AUTH"})
      }
  }
  else {
    console.log("SESSION FAILED *******");
    res.json({ id: '1003', code : "NO VALID QUERY"})
  }
}


