
// local fileSystem
import * as fs from 'fs';


// debugFlag level violates admin confidentiality
const debugFlag=null;

// SETTING THIS WILL VIOLATE PRIVACY AT ADMIN CONSOLE
const debugFlagReport=null;

const MAIN = "main.json";

import { Slash } from './serverSession'

import { fetchLatestEmail } from './txnMailer'

const https = require('https');
const bpStorage=null;

const sessionKeys = ["partner","client","year","remote","time","sheetCells","sheetName","id","creditorsT","sheetFile","sessionId","generated","ext","clientFunction","strTimeSymbol","fireBase"]


export function accessFirebase(accessMethod,filebaseConfig,partner,client,year,jData,startSessionCB,res) { 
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


      //if(debugFlag) console.log("0030 getFileContents  "+JSON.stringify(data));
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
          console.log("0050 plainFileIO.makeSession set txnPattern keys="+JSON.stringify(Object.keys(session)));
        } catch(err) {
          console.error("0053 plainFileIO.makeSession txnPattern="+txnPattern+" ERR "+err.toString());
        }
      }
      else console.log("0058 plainFileIO.makeSession by reading these keys="+JSON.stringify(Object.keys(session)));

      return session;
}


export async function bucketDownload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

    if(debugFlag) console.log('0038 plainFileIO.bucketDownload jData '+JSON.stringify(jData))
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


            if(debugFlag>1) console.log('0040 plainFileIO.bucketDownload read '+txnFileName+' --> '+txnPattern)



            // GH20250212 read local main.json from a file
            const dataFilePath = localPath+client+slash+year+slash+MAIN;
            if(debugFlag>1) console.log('0042 plainFileIO.bucketDownload read root/entity/client/year/txnPattern.txt; '+txnPattern)

            try {


                let session = {};

                //Read data from the JSON file
                let strBody = await fs.promises.readFile(dataFilePath,  'utf8');
                //  fs.readFileSync(fileName, 'utf8');

                if(debugFlag) console.log("0044 plainFileIO.bucketDownload plain local file read "+dataFilePath+" DONE");
                // GH20250714
                // console.log("0046 plainFileIO.bucketDownload plain  file read "+strBody);

                session = makeSession(strBody,partner,client,year,txnPattern)

                if(debugFlagReport) console.dir("0046 plainFileIO.bucketDownload session "+JSON.stringify(session));

                // AVOID double HEADERS 
                startSessionCB(session,callRes,jData); 
                // 3rd param to startSessionCB JData is from config = 1st arg on calling plainFileIO.js
    

                if(debugFlagReport) console.dir("0048 plainFileIO.bucketDownload returned from startSessionCB ");

                return null;
            } catch(e) {

              if(debugFlag) console.log("0033 plainFileIO.bucketDownload plain local file "+dataFilePath+" read FAILED");
            }
        }
      }    
      return null; // synch caller gets null value
}


/*
export async function emailDownload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

    if(debugFlag) console.log('0090 plainFileIO.emailDownload jData '+JSON.stringify(jData))
        let sClient = client.replace('.','_');
    let iYear = 0
    try {
        iYear = parseInt(year);
    } catch(e) {}

    if (process && process.env) {
      
      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;


            if(debugFlag>1) console.log('0092 plainFileIO.emailDownload')



                //Read data from the JSON in email body

            try {


                let session = {};

                let strBody = fetchLatestEmail();

                if(debugFlag) console.log("0096 plainFileIO.emailDownload plain local file read "+strBody+" DONE");

                session = makeSession(strBody,partner,client,year,null)

                if(debugFlagReport) console.dir("0096 plainFileIO.emailDownload session "+JSON.stringify(session));

                // AVOID double HEADERS 
                startSessionCB(session,callRes,jData); 
                // 3rd param to startSessionCB JData is from config = 1st arg on calling plainFileIO.js
    

                if(debugFlagReport) console.dir("0098 plainFileIO.emailDownload returned from startSessionCB ");

                return null;

            } catch(e) {

              if(debugFlag) console.log("0093 plainFileIO.emailDownload plain reading mails FAILED "+e.toString());
            }
        
      }    
      return null; // synch caller gets null value
}

*/






const jMetadata = { contentType: 'application/json' };

export async function bucketUpload(bpStorage,partner,client,year,jData,startSessionCB,callRes) {

  let downloadUrl = "no bpStorage";

  console.log("0070 plainFileIO.bucketUpload plain local file write ENTER");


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

              if(debugFlag) console.log("0072 plainFileIO.bucketUpload plain local file write DONE: "+dataFilePath);


            } catch(e) {

              if(debugFlag) console.log("0073 plainFileIO.bucketUpload plain local file "+dataFilePath+" write FAILED");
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
        
        
            console.log("0054 loadFBConfig from "+fileName);
            try {
              let configStr = fs.readFileSync(fileName, 'utf8');
              if(configStr) {
                try {
                  fbConfig = JSON.parse(configStr);
                } catch(err) { console.dir("0055 FAILED PARSING CONFIG "+fileName); }
              } else console.log("0057 READ SEC FILE  - EMPTY");
          } catch(err) { console.dir("0055 FAILED READING CONFIG "+fileName); }
           if(!fbConfig) console.log("0059 loadFBConfig CWD="+process.cwd()+" ROOT="+dir+" NO/INVALID CONFIG FILE "+fileName);
       
    } else {
      console.log("0051 loadFBConfig NO CONFIG ");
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
      console.log("0052 READ SET fbConfig from env(.local)");              
    }
    return fbConfig;
} 



export function fbDownload(jConfig,partner,client,year,callBack,res) {
    if(jConfig) {
        console.log("0016 plainFileIO.fbDownload with jConfig="+JSON.stringify(jConfig))
        // FILEBASE
        const fbConfig = loadFBConfig(jConfig.root,jConfig.bucket);
        if(fbConfig) {        
            console.log("0016 plainFileIO.fbDownload FILEBASE CONFIG fbConfig="+JSON.stringify(fbConfig))
            //accessFirebase(emailDownload,fbConfig,partner,client,year,jConfig,callBack,res);
            accessFirebase(bucketDownload,fbConfig,partner,client,year,jConfig,callBack,res);
            return "fbDownload";
        } else {
            console.log("0033 plainFileIO.fbDownload NO FILEBASE CONFIG but jConfig="+JSON.stringify(jConfig))
            return null;
        }
    } else {
      let fbConfig={

      }
      console.log("0031 server.fbDownload NO jConfig FROM SERVER")
    }
    
    return null;
    
}

