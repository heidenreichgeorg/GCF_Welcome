
// local fileSystem
import * as fs from 'fs';


// debugFlag level violates admin confidentiality
// SETTING THIS WILL VIOLATE PRIVACY AT ADMIN CONSOLE
const debugFile=true;


const MAIN = "main.json";

import { Slash } from './serverSession'

// import { fetchLatestEmail } from './txnMailer' // causes isses with CommonJS
// const mailer = require('./txnMailer');

const https = require('https');
const bpStorage=null;


import { REACT_APP_API_HOST } from '../modules/sessionmanager';


const sessionKeys = ["partner","client","year","remote","time","sheetCells","sheetName","id","creditorsT","sheetFile","sessionId","generated","ext","clientFunction","strTimeSymbol","fireBase"]


export function compute1(accessMethod,filebaseConfig,partner,client,year,jData,startSessionCB,res) { 
    let url = accessMethod(bpStorage,partner,client,year,jData,startSessionCB,res);
    if(jData) {
      jData.firebase = url;    
    }
}




function getFileContents(fileName) {
  return new Promise((resolve, reject) => {
    let contents = ""
    fs.readFile(fileName, (err, data) => {
      
      //if(!data) { console.log("0033 getFileContents FILE NOT FOUND ");reject(null);  }
      if (err) { console.log("0033 getFileContents FAILED "+JSON.stringify(err));reject(null);  }


      if(debugFile) console.log("0030 getFileContents  "+JSON.stringify(data));
      resolve(data ? data.toString() : null)
    });
  })
}

// ONLY FOR BROWSERS gsutil cors set cors.json gs://bookingpapages-a0a7c -

function makeSession(strBody,partner,client,year,txnPattern) {

      let session = {}

      try {
        // build session object
          session = JSON.parse(strBody);
      } catch(err) {}
        
      // GH202501
      session.partner = partner;
      session.client = client;
      session.year = year;

      // GH202311
      // in case entity/CLIENT/YEAR/txnPattern.txt JSON file exists
      // session.txnPattern will be overwritten with that file
      if(txnPattern) {
        try {
          // GH20231127 using jConfig, add local txnPattern data
          session.txnPattern = JSON.parse(txnPattern);
          if(debugFile) console.log("0050 plainFileIO.makeSession set txnPattern keys="+JSON.stringify(Object.keys(session)));
        } catch(err) {
          console.error("0053 plainFileIO.makeSession txnPattern="+txnPattern+" ERR "+err.toString());
        }
      }
      else if(debugFile) console.log("0058 plainFileIO.makeSession by reading these keys="+JSON.stringify(Object.keys(session)));

      return session;
}


export async function bucketDownload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

    if(debugFile) console.log('0038 plainFileIO.bucketDownload jData '+JSON.stringify(jData))
        let sClient = client.replace('.','_');
    let iYear = 0
    try {
        iYear = parseInt(year);
    } catch(e) {}

    if (process && process.env) {
      
      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;

        if(process.env.localPath) {


            // read from NEXTCLOUD Documents from localPath folder
            let localPath = process.env.localPath;

            
            let txnFileName = process.env.localPath+client+"/"+year+"/txnPattern.txt";
            let txnPattern = null;
            try { txnPattern = await getFileContents(txnFileName);
            } catch(e) {}


            if(debugFile>1) console.log('0040 plainFileIO.bucketDownload read '+txnFileName+' --> '+txnPattern)



            // GH20250212 read local main.json from a file
            const dataFilePath = localPath+client+slash+year+slash+MAIN;
            if(debugFile>1) console.log('0042 plainFileIO.bucketDownload read root/entity/client/year/txnPattern.txt; '+txnPattern)

            try {


                let session = {};

                //Read data from the JSON file
                let strBody = await fs.promises.readFile(dataFilePath,  'utf8');

                if(debugFile) console.log("0044 plainFileIO.bucketDownload plain local file read "+dataFilePath+" DONE");
                // GH20250714
                // console.log("0046 plainFileIO.bucketDownload plain  file read "+strBody);

                session = makeSession(strBody,partner,client,year,txnPattern)

                if(debugFile) console.dir("0046 plainFileIO.bucketDownload session #"+JSON.stringify(session).length);

                // AVOID double HEADERS 
                startSessionCB(session,callRes,jData); 
                // 3rd param to startSessionCB JData is from config = 1st arg on calling plainFileIO.js
    

                if(debugFile) console.dir("0048 plainFileIO.bucketDownload returned from startSessionCB ");

                return null;
            } catch(e) {

              console.error("0043 plainFileIO.bucketDownload plain local file "+dataFilePath+" read FAILED");
            }
        }
      }    
      return null; // synch caller gets null value
}



export async function emailDownload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

    if(debugFile) console.log('0090 plainFileIO.emailDownload jData '+JSON.stringify(jData))
        let sClient = client.replace('.','_');
    let iYear = 0
    try {
        iYear = parseInt(year);
    } catch(e) {}

    if (process && process.env) {
      
      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;



            //Read data from the JSON in email body

            try {


                let session = {'partner':partner,'client':client,'year':year};

                if(debugFile) console.log("0092 plainFileIO.emailDownload session= "+JSON.stringify(session));


                let strBody = await handleEmails(session);

                if(debugFile) console.log("0094 plainFileIO.emailDownload received email= #"+strBody.length+" DONE");

                session = makeSession(strBody,partner,client,year,null)

                if(debugFile) console.dir("0096 plainFileIO.emailDownload session #"+JSON.stringify(session).length);

                // AVOID double HEADERS 
                startSessionCB(session,callRes,jData); 
                // 3rd param to startSessionCB JData is from config = 1st arg on calling plainFileIO.js
    

                if(debugFile) console.dir("0098 plainFileIO.emailDownload returned from startSessionCB ");

                return null;

            } catch(e) {

              console.error("0093 plainFileIO.emailDownload plain reading mails FAILED "+e.toString());
            }
        
      }    
      return null; // synch caller gets null value
}

export async function handleEmails(session) {

        if(debugFile) console.log("1300 handleEmails");
        
        let jResponse = {};

        const requestOptions = {
                method: 'POST',
                headers: {  'Accept': 'application/json'
                            ,'Content-Type': 'application/json'
                            ,'withCredentials':'true' // GH20230226
                            ,'Access-Control-Allow-Origin': '*' // GH20230226
                            ,'Access-Control-Allow-Headers':'Origin, X-Requested-With, Content-Type, Accept,withCredentials' // GH20230226
                            ,'mode':'cors'
                        },
                body: JSON.stringify(session)
        };
        if(debugFile) console.log("1302 handleEmails EMAIL REQUEST "+JSON.stringify(requestOptions));


        let strParam=`partner=${session.partner}&client=${session.client}&year=${session.year}`
        if(debugFile) console.log("1304 handleEmails EMAIL PARAMS "+strParam);
        


        // server-side fetch needs an absolute URL
        let LOCALHOST = "127.0.0.1:3000"

        jResponse = await fetch(`http://${LOCALHOST}${REACT_APP_API_HOST}/EMAIL?${strParam}`, requestOptions)
            .then(res => res.json())
            .then(jData => { 

              console.log("1308 handleEmails fetch EMAIL RESULT #"+JSON.stringify(jData).length);
              
              return jData; 

            }) .catch((e) => {
                //console.log("1309 EMAIL handleEmails ERROR ");
                //setStatus('error')
                if(debugFile) console.log("1309 EMAIL handleEmails ERROR "+e.toString());
            });

      console.log("1310 handleEmails() RESULT #"+JSON.stringify(jResponse).length);
      return JSON.stringify(jResponse);
  }







const jMetadata = { contentType: 'application/json' };

export async function bucketUpload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

  let downloadUrl = "no bpStorage";

  if(debugFile) console.log("0070 plainFileIO.bucketUpload plain local file write ENTER");


    // sanitize input
    let sClient = client.replace('.','_');

    downloadUrl = "plainFileIO.bucketUpload sClient="+sClient;

    let iYear = parseInt(year);

    downloadUrl = "plainFileIO.bucketUpload sClient="+sClient+"   iYear="+iYear;

    if (process && process.env) {
      






      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;
      const strFile = sClient+slash+iYear+slash+MAIN;

      if(process.env.localPath) {

            // must be terminated with a slash
            let localPath = process.env.localPath;

            // GH20250212 write local main.json

            // write to NEXTCLOUD Documents Privat
            const dataFilePath = localPath+strFile;
            try {


	            // Write the updated data to the JSON file
    	        let writeResult = await fs.promises.writeFile(dataFilePath, JSON.stringify(jData));

              if(debugFile) console.log("0072 plainFileIO.bucketUpload plain local file write DONE: "+dataFilePath);


            } catch(e) {

              console.error("0073 plainFileIO.bucketUpload plain local file "+dataFilePath+" write FAILED");
            }      
      }
    }
    return downloadUrl;
}







export function loadFBConfig(dir,config) {
    var fbConfig=null;
    if(dir && dir.length>0 && config && config.length>0) {
        
        let fileName = dir+config+".json";
        // mount volume in docker-compose.yml
        //     volumes:      
        //      - sec:/usr/sec 
        //   volumes:      
        //    sec:
        
        
            if(debugFile) console.log("0054 loadFBConfig from "+fileName);
            try {
              let configStr = fs.readFileSync(fileName, 'utf8');
              if(configStr) {
                try {
                  fbConfig = JSON.parse(configStr);
                } catch(err) { console.dir("0055 FAILED PARSING CONFIG "+fileName); }
              } else console.error("0057 READ SEC FILE  - EMPTY");
          } catch(err) { console.error("0055 FAILED READING CONFIG "+fileName); }
           if(!fbConfig) console.error("0059 loadFBConfig CWD="+process.cwd()+" ROOT="+dir+" NO/INVALID CONFIG FILE "+fileName);
       
    } else {
      console.error("0051 loadFBConfig NO CONFIG ");
      fbConfig={
        'projectId':process.env.projectId,
        'authDomain':process.env.authDomain,
        'storageBucket':process.env.storageBucket,
        'apiKey':process.env.apiKey,
        'appId':process.env.appId,
        'messagingSenderId':process.env.messagingSenderId,
        'usermail':process.env.usermail,
        'userpassword':process.env.userpassword
      }
      if(debugFile) console.log("0052 READ SET fbConfig from env(.local)");              
    }
    return fbConfig;
} 



export function fbDownload(jConfig,partner,client,year,callBack,res) {
    if(jConfig) {
        if(debugFile) console.log("0016 plainFileIO.fbDownload with jConfig="+JSON.stringify(jConfig))
        // FILEBASE
        const fbConfig = loadFBConfig(jConfig.root,jConfig.bucket);
        if(fbConfig) {        
            if(debugFile) console.log("0016 plainFileIO.fbDownload FILEBASE CONFIG fbConfig="+JSON.stringify(fbConfig))


            // FILE-based READ
            compute1(bucketDownload,fbConfig,partner,client,year,jConfig,callBack,res);
            return "fbDownload";
        } else {
            console.error("0033 plainFileIO.fbDownload NO FILEBASE CONFIG but jConfig="+JSON.stringify(jConfig))
            return null;
        }
    } else {
      let fbConfig={

      }
      if(debugFile) console.log("0031 server.fbDownload NO jConfig FROM SERVER")
    }
    
    return null;
    
}

export function emDownload(jConfig,partner,client,year,callBack,res) {
    
      if(debugFile) console.log("0016 plainFileIO.emDownload")
      // FILEBASE
      
      // GH20261207 EMAIL-based READ
      compute1(emailDownload,{},partner,client,year,jConfig,callBack,res); 


      return "emDownload";
      
}

