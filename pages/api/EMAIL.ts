// violates confidentials secrecy
const debugFlagAUTH=1;

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'


import { currentHash } from '../../modules/login'
import {  init, signIn, startSessionJSON } from '../../modules/serverSession'


let config = null;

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


function receiveEmails(session:any, res:NextApiResponse<any>,jData:any) {

    console.log("0088 EMAIL "+JSON.stringify(jData));

}