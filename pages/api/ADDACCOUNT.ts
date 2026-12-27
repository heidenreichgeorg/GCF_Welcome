// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { strSymbol,timeSymbol } from '../../modules/login'
import  { init, signIn } from '../../modules/serverSession'
import  { sendFile, writeFile } from '../../modules/writeModule'
import { J_ACCT } from '@/modules/terms';

let config:string|null;

const debugFlag=false;

// data that can be computed synchronously
let reqBody:String[] | null;

var partner:string|string[]|undefined;
var client:string|string[]|undefined;
var year:string|string[]|undefined;

let sessionTime="";
let nextSessionId= "";


// left free lower lane is a white button
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if(debugFlag) console.log("\n2000 ADDACCOUNT.handler "+JSON.stringify(req.query));
  sessionTime=timeSymbol();
  nextSessionId= strSymbol(sessionTime+client+year+sessionTime);


  if(req && req.query && req.socket) {       


     let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module


     jConfig.column=req.query.column; 
     // trick to use jConfig as carrier from client req.query into jData input to the callback
     // DOES NOT WORK REPEATEDLY
    
     partner = req.query.partner,
     client =  req.query.client;
     year = req.query.year;
     const query = { "ext":"JSON", "client":client, "partner":partner, "year":year  }; // GH20250112
     if(debugFlag) console.log("2010 ADDACCOUNT.handler "+JSON.stringify(query));


     // read from file
     signIn(jConfig,query,req.socket.remoteAddress,res,downloadPlusAcct); 
     console.log("ADDACCOUNT OK *******");
  }
  else {
    console.log("ADDACCOUNT FAILED *******");
    res.json({ id: '2001', code : "NO VALID QUERY"})
  }
}

function downloadPlusAcct(session:any, res:NextApiResponse<any>, jData:any) {
  
    if(debugFlag) console.log("2100 app.post ADDACCOUNT");
    if(session) {
        let sessionId = session.id; 
        if(sessionId && jData.column) {
        
            let iColumn = parseInt(jData.column);
            console.log("2110 GET ADDACCOUNT ("+JSON.stringify(jData)+") INTO "+iColumn+" FOR "+session.id);
    

            // 20230816
            if(iColumn>J_ACCT && session.sheetCells) {
                if(debugFlag) console.log("2120 /ADDACCOUNT map addAccount"); 
                let sheetCells = session.sheetCells.map((row:any,line:number)=>( addAccount(row,line,iColumn)));
                session.sheetCells = sheetCells;
            } else console.log("2121 /ADDACCOUNT no columns"); 


            if(session.sheetName) {
                let client = session.client;
                let year = session.year;
                let sheetName = session.sheetName;
                if(debugFlag) console.log("2130 /ADDACCOUNT sheetName="+sheetName); 
                if(client && year) {

                    console.log("2140 GET /ADDACCOUNT "+sheetName+ " for ("+client+","+year+")");
                    session.serverFile = jData.root + "NACT" + session.year + timeSymbol() + ".json"
                    writeFile(session);

                    try {
                        if(debugFlag) console.log("2160 GET /ADDACCOUNT JSON "+JSON.stringify(session.serverFile));

                        // check file and send response to client
                        sendFile(session, res);
                        
                    } catch(e) { console.dir("ADDACCOUNT.ts sendFile "+e)}
                    return;
                } else console.log("2141 GET /ADDACCOUNT NO CLIENT NO YEAR"+JSON.stringify(Object.keys(session)));
            } else console.log("2143 GET /ADDACCOUNT NO SHEETNAME IN SESSION"+JSON.stringify(Object.keys(session)));
        } else console.log("2145 GET /ADDACCOUNT NO sessionId");
    } else { console.log("2115 app.post ADDACCOUNT NO session"); }        
}



// insert account into <row> after <column> in <line>
function addAccount(row:any,line:number,column:number) {
    let result = (column<row.length) ? row.slice(0,column+1) : row;
    if(line<10) {
        result.push("NACC");
        if(debugFlag) console.log("+"+column+" #"+line+":"+JSON.stringify(result));
    }  else result.push("");
    return (column<row.length) ? result.concat(row.slice(column+1)) : result;    
}


