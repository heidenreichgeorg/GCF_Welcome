// write POST body to local mainYYYY.json file

import { networkInterfaces } from 'os';
// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { strSymbol,timeSymbol } from '../../modules/login'
import { init,localhost } from '../../modules/serverSession'
import { startSessionDisplay,save2Bucket } from '../../modules/writeModule'
import { compile } from '../../modules/compile'

const debugFlagUpload = false;

var nets;

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<any>
  ) {
    let strTimeSymbol = timeSymbol();
    console.log("\n\n9000 UPLOAD at "+strTimeSymbol);

    let jConfig =  init(process.argv) as any; // GH20221003 need to init for each module

    nets = networkInterfaces();


    // client sends yearclient.JSON file
    // this json has to be stored in heap
    //var signup = "NO SESSION";

    let remote = req.socket.remoteAddress;
    console.log("9004 app.post UPLOAD from "+remote);

    let rawData = req.body;
    if(debugFlagUpload) console.dir("9010 app.post UPLOAD with "+rawData);


    if(rawData && rawData.client && rawData.year) {

        let partner = rawData.partner;
        let client = rawData.client;
        let year   = rawData.year;
        let time   = rawData.time;    
        let clientFunction=rawData.clientFunction.split('_')[0];    
        let sessionId = rawData.id;
        let computed = strSymbol(time+client+year+time);

        if(sessionId===computed) { } 
        else {
            rawData.id=computed;
            sessionId=computed;
        }
        if(debugFlagUpload) console.dir("9012 app.post UPLOAD partner="+partner+"  client="+client+",year="+year+",time="+time+",r="+remote+"  ---> "+computed);


        if(sessionId!=null && computed!=null && year!=null && client!=null) {
            // save file on server, not on client and forward to LOGIN page
            if(debugFlagUpload) console.dir("9014 app.post UPLOAD with function="+clientFunction+",partner="+partner+",client="+client+",year="+year+",time="+time+",r="+remote+"  ---> "+computed);
         
            let sessionData = rawData;
            sessionData.strTimeSymbol=strTimeSymbol;
            sessionData.clientFunction = clientFunction;

            // CHOOSE COMPILER based on clientFunction
            // SERVER FUNCTION COMPILE GH20220918
            sessionData.generated = compile(sessionData);


            // INSTEAD OF LOCAL FILE STORAGE
            //  setSession(sessionData);


            // PERSISTENT FB CLOUD FILE STORAGE
            // SETS SESSION AFTER WRITE
            save2Bucket(jConfig,sessionData,partner,client,year);

            
            // 20221202 what if jConfig.bucket==null and no bucket shall be used?
            // shortcut for OFFLINE start  
            // 20221207 DO NOT call sendDisplay              
            startSessionDisplay(sessionData,null); 
            if(debugFlagUpload) console.dir("9020 app.post UPLOAD starts offline");
            

            
            let cmdLogin = "http://"+localhost().addr+":3000/Status?partner="+partner+"&client="+client+"&year="+year; // GH20250112
            // should not set a sesssion.id because id not known while async save2bucket is not finished       

            if(debugFlagUpload) console.dir("9022 app.post UPLOAD rendering QR code");
            console.log("UPLOAD OK *******");

            res.write('<DIV class="attrRow"><H1>'+year+'&nbsp;'+client+'&nbsp;</H1>'
                +'<DIV class="attrRow"><DIV class="FIELD C100"><A HREF="'+cmdLogin+'"><BUTTON class="largeKey">LOGIN</BUTTON></A></DIV></DIV>'
                +'</DIV>'
                );
            res.end();
            

        } else {
            if(debugFlagUpload) console.log ( "9013 UPLOAD VOID client="+client+",year="+year+",time="+time+",addr="+remote+"  ---> "+computed);
            console.log("UPLOAD FAILED *******");
        }


        return;
    } else {
        console.log("UPLOAD FAILED *******");
        console.error ( "9009 UPLOAD EMPTY JSON "+JSON.stringify(Object.keys(rawData)) +" from addr="+remote);

    }
    // send back sessionId to client browser or file
    //res.writeHead(HTTP_WRONG, {"Content-Type": "text/html"});
    res.write("\n<HTML><HEAD><link rel='stylesheet' href='./FBA/mobile_green.css'/></HEAD><TITLE>UPLOAD Welcome</TITLE>INVALID SESSION FILE 'client' and/or 'year' missing</HTML>\n\n"); 
    res.end();
}


