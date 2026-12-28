// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// LOGIN + (LOCK) + sends pre-formatted transaction as eMail for next year




// leaks credentials
const debugNEXT=false;

import type { NextApiRequest, NextApiResponse } from 'next'
import { fbSendMail  } from "./BOOK"



// data that can be computed synchronously
let reqBody:String[] | null;

let partner = ""; // GH20250112
let client = "";
let year="";


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if(debugNEXT) console.log("\n8000 NEXT.handler");
  if(req) {

    if(req.query) {       
        if(debugNEXT) console.log("\n8030 NEXT.handler query="+JSON.stringify(req.query));

        let query = req.query

        let strQuery = JSON.stringify(query);

        if(req.body) {       
        
            if(debugNEXT) console.log("8040 NEXT.handler "+strQuery);

            let jQuery = JSON.parse(strQuery)

            if(jQuery.nextyear) {

                jQuery.subject="OPEN "+jQuery.nextyear;

                console.log("\n8050 NEXT.handler query="+JSON.stringify(jQuery));
                // make an eMail
                // full session object console.log("8060 "+JSON.stringify(reqBody)) 

                fbSendMail(jQuery).then(()=>{console.log("8070 eMail SENT ");  });
               }
            res.json(req.body);
        }
        else {
            console.log("8065 NEXT.handler  NO VALID req.body");
            console.log("NEXT FAILED *******");
            res.json({ id: '8065', code : "NO VALID req.body"});
        }
    }
    else {
      console.log("8063 NEXT.handler  NO VALID req.query");
      console.log("NEXT FAILED *******");
      res.json({ id: '8063', code : "NO VALID req.query"});
    }
  
  }
  else {
    console.log("8061 NEXT.handler  NO VALID req");
    console.log("NEXT FAILED *******");
    res.json({ id: '8061', code : "NO VALID req"});
  }
}

