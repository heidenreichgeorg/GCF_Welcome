
// local fileSystem
import * as fs from 'fs';

//import readline from 'readline';

// debugFlag level violates admin confidentiality
// SETTING THIS WILL VIOLATE PRIVACY AT ADMIN CONSOLE
const debugFile=true;

const NAMELENGTH = 1023

import { makeSession, Slash } from './serverSession'


const https = require('https');


import { REACT_APP_API_HOST } from '../modules/sessionmanager'

const sessionKeys = ["partner","client","year","remote","time","sheetCells","sheetName","id","creditorsT","sheetFile","sessionId","generated","ext","clientFunction","strTimeSymbol","fireBase"]


export function compute1(accessMethod,accessConfig,partner,client,year,jData,startSessionCB,res) { 
    let url = accessMethod(accessConfig,partner,client,year,jData,startSessionCB,res);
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

//const fs = require('node:fs');

export async function readLatestMain(jConfig,partner,client,year,jData,startSessionCB,callRes) {
    if(debugFile) console.log('0120 plainFileIO.readLatestMain jData '+JSON.stringify(jData))
    let sClient = client.replace('.','_');
    let iYear = 0
    try {
        iYear = parseInt(year);
    } catch(e) {}

    if (jConfig && jConfig.root ) {
      
      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;


        // read from NEXTCLOUD Documents from localPath folder
        let localPath = process.env.localPath+client+slash+year+slash;
        let localFile = process.env.localFile+year; // add year

        // GH20250212 read local main.json from a file
        

        
        if(debugFile) console.log('0122 plainFileIO.readLatestMain read from file '+localPath+localFile+".json")

        try {

          const isMain = fileName => {  return fileName && fileName.startsWith(localFile)  };

          let result = fs.readdirSync(localPath)// .map(fileName => { localPath+fileName }) // .filter(isMain);

          if(result && result.length>0) {

            let dataFilePath = result.pop(); // take latest file from list

            if(debugFile && dataFilePath && dataFilePath.length>0 && dataFilePath.length<NAMELENGTH) {

              console.log('0124 plainFileIO.readLatestMain read local file='+dataFilePath)
              callRes.json(readLocalFile(localPath+dataFilePath,startSessionCB,callRes,jData))
              return null;
/*
              const rl = readline.createInterface({
                  input: process.stdin,
                  output: process.stdout,
                });

                rl.question(dataFilePath+` READ this local file? y/N`, name => {
                  if(name && name==='y') {
                    console.log('0124 plainFileIO.readLatestMain at '+localPath+'  --> '+dataFilePath)
                    callRes.json(readLocalFile(localPath+dataFilePath,startSessionCB,callRes,jData))
                    return null
                  }
                  rl.close();
                  callRes.json({id:'0124', response:'Did not accept file '+dataFilePath})
                  return null;
                });
*/            

            }

            callRes.json({id:'0126', response:'Did not accept file from directory'+result.join(',')})
            return null; // await readLocalFile(dataFilePath,startSessionCB,callRes,jData)

          } else console.error("0125 plainFileIO.readLatestMain no local file"); 

        } catch(e) {

          console.error("0123 plainFileIO.readLatestMain plain local file read FAILED "+e.toString());            
      }
  }  else  console.error("0121 plainFileIO.readLatestMain NO jConfig as 1st parameter");

  return null; // synch caller gets null value
}

export async function bucketDownload(jConfig,partner,client,year,jData,startSessionCB,callRes) {

    if(debugFile) console.log('0038 plainFileIO.bucketDownload jData '+JSON.stringify(jData))
        let sClient = client.replace('.','_');
    let iYear = 0
    try {
        iYear = parseInt(year);
    } catch(e) {}

    if (jConfig && jConfig.root && jConfig.bucket) {
      
      let slash = Slash; 
      if(process.env.slash) slash = process.env.slash;


      // read from NEXTCLOUD Documents from localPath folder
      let localPath = process.env.localPath;

      // GH20250212 read local mainYYYY.json from a file
      const dataFilePath = jConfig.root+client+slash+year+slash+jConfig.bucket+".json";
      if(debugFile) console.log('0042 plainFileIO.bucketDownload read from file '+dataFilePath)

      return await readLocalFile(dataFilePath,startSessionCB,callRes,jData)

         
    }  else  console.error("0041 plainFileIO.bucketDownload NO jConfig as 1st parameter");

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


                let signature = {'partner':partner,'client':client,'year':year};

                if(debugFile) console.log("0092 plainFileIO.emailDownload for "+JSON.stringify(signature));


                let strBody = await handleEmails(signature);

                if(debugFile) console.log("0094 plainFileIO.emailDownload received email= #"+strBody.length+" DONE");

                let session = makeSession(strBody,partner,client,year,null)

                if(debugFile) console.dir("0096 plainFileIO.emailDownload session "+JSON.stringify(session).substring(0,40));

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
                body:  JSON.stringify(session)
        };
        if(debugFile) console.log("1302 handleEmails EMAIL REQUEST "+JSON.stringify(requestOptions));


        let strParam=`partner=${session.partner}&client=${session.client}&year=${session.year}`
        if(debugFile) console.log("1304 handleEmails EMAIL PARAMS "+strParam);
        


        // server-side fetch needs an absolute URL
        let LOCALHOST = "127.0.0.1:3000"
        jResponse = await fetch(`http://${LOCALHOST}${REACT_APP_API_HOST}/EMAIL?${strParam}`, requestOptions)
        // GH20261227
        //jResponse = await fetch(`${REACT_APP_API_HOST}/EMAIL?${strParam}`, requestOptions)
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
      const strFile = sClient+slash+iYear+slash+(process.env.localFile)+iYear+".json";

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







export function loadFBConfig(dir,sConfigFileName) {
  // either read local file with configuration (Docker, Firebase) or set from env.local
    var fbConfig=null;
    if(dir && dir.length>0 && sConfigFileName && sConfigFileName.length>0) {
        
        let fileName = dir+sConfigFileName+".json";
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
      console.error("0051 loadFBConfig NO sConfigFileName ");
      fbConfig={
        'root':process.env.localPath,
        'bucket':process.env.localFile
      }
      if(debugFile) console.log("0052 READ SET fbConfig from env(.local)");              
    }
    return fbConfig;
} 



export function fbDownload(jConfig,partner,client,year,callBack,res) {
    if(jConfig) {
        if(debugFile) console.log("0016 plainFileIO.fbDownload with jConfig="+JSON.stringify(jConfig))
        

        // FILEBASE from local configuration file 
        // GH20261227 const fbConfig = loadFBConfig(jConfig.root,jConfig.bucket);
        const fbConfig = jConfig;
        // SKIP reading local configuration file


        if(fbConfig.root && fbConfig.bucket) {        
            if(debugFile) console.log("0016 plainFileIO.fbDownload FILEBASE CONFIG fbConfig="+JSON.stringify(fbConfig))

            // FILE-based READ
            //compute1(bucketDownload,fbConfig,partner,client,year,jConfig,callBack,res);
            readLatestMain(fbConfig, partner, client, year, jConfig, callBack, res); // GH20261230
            return "fbDownload";
        } else {
            console.error("0033 plainFileIO.fbDownload NO FILEBASE CONFIG but jConfig="+JSON.stringify(jConfig))
            return null;
        }
    } else {
      let fbConfig={
          root:"//home", bucket:"file" 
      }
      if(debugFile) console.log("0031 plainFileIO.fbDownload NO jConfig from caller")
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


async function readLocalFile(dataFilePath,startSessionCB,callRes,jData) {
  let session = {};
  try {

      //Read data from the JSON file
      let strBody = await fs.promises.readFile(dataFilePath,  'utf8');

      if(debugFile) console.log("0044 plainFileIO.readLocalFile plain local file read "+dataFilePath+" CALLED");
      // GH20250714
      console.log("0046 plainFileIO.readLocalFile plain  file read #"+strBody.length);

      session = makeSession(strBody,partner,client,year,null)

      if(debugFile) console.dir("0046 plainFileIO.readLocalFile session #"+JSON.stringify(session).length);

      // AVOID double HEADERS 
      startSessionCB(session,callRes,jData); 
      // 3rd param to startSessionCB JData is from config = 1st arg on calling plainFileIO.js


      if(debugFile) console.dir("0048 plainFileIO.readLocalFile returned from startSessionCB ");

      return null;
  } catch(e) {

    console.error("0043 plainFileIO.readLocalFile plain local file "+dataFilePath+" read FAILED "+e.toString());
  }
  return session;
}