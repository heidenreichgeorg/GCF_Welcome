
//import * as IMAP from 'imapflow'

const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');

const debug = true;


const MAINLENGTH = 345678

//
// SUBJECT startswith mmddhhXXXXXXXXXXX
//
// with X being the hash of the concatenated string of mmddhh + client + year 
// such that one has to know the client and the year in order to obtain the right mail
// and the reader also has to know the hash pattern which can be specific for a client
//

export function jMakeConnection(host,port) {
    return {
            host: host,
            port: port,

            secure: true, // Enforces implicit SSL/TLS for Port 993
            secureConnection: true,
            ssl: true,
            logger: false, // Set to true if you want detailed IMAP protocol logs

            auth: {
                user: process.env.txnPostbox,
                pass: process.env.txnMailer
            }
        }
}

function getClient() { 


    if (process && process.env) {

        return new ImapFlow(jMakeConnection('imap.strato.de', 993))

    }
    else {
        console.error("2101 EMAIL getClient() no environment")
        return null;
    }

}

export async function fetchLatestEmail(sessionClient,sessionYear) {

    let imap = getClient()
    let jResponse={}
    let strResponse="NO MAIL";

    try {

        //console.log('2110 fetchLatestEmail() Connecting to STRATO IMAP server ['+process.env.txnMailer+']');

        // Connect to imap.strato.de
        await imap.connect();
        console.log('2120 fetchLatestEmail() Connected to STRATO IMAP server.');

        // Acquire a lock on the INBOX
        const lock = await imap.getMailboxLock('INBOX');
        try {
            console.log(`2130 fetchLatestEmail() MAILER Total messages in INBOX: ${imap.mailbox.exists}`);

            // Fetch the latest message if the inbox is not empty
            if (imap.mailbox.exists > 0) {


/*
                        var email = [];
                        imap.once('ready', function() {
                        openInbox(function(err, box) {
                        if (err) throw err;
                        imap.search([[ 'HEADER', 'SUBJECT', 'ABCDEFG'] ], function(err, results) {
                            if (err) throw err;
                        var f = imap.seq.fetch(results, {
                            bodies: 'HEADER.FIELDS (FROM SUBJECT DATE)',
                        });
                        f.on('message', function(msg, seqno) {
                            var prefix = '(#' + seqno + ') ';
                            msg.on('body', function(stream, info) {
                            var buffer = '';
                            stream.on('data', function(chunk) {
                                buffer += chunk.toString('utf8'); 
                            });
                            stream.once('end', function() {
                                email.push(prefix + inspect(Imap.parseHeader(buffer)));
                            });
                            });
                        });
*/


                let seq = imap.mailbox.exists;
                var message=null;
                while(seq>0) {
                    message = await imap.fetchOne(seq, {
                        envelope: true,
                        source: true // Raw email content for mailparser
                    });
                    if(message.envelope.subject==="2025") seq=0;
                    else seq--;
                } 

                try {
                    if(message) { 
                        console.log('2140 fetchLatestEmail() Subject:', message.envelope.subject);
                        console.log('2142 fetchLatestEmail() From:', message.envelope.from[0].address);
                        console.log('2144 fetchLatestEmail() Date:', message.envelope.date);

                        // Parse the raw email source into readable text/HTML
                        const parsed = await simpleParser(message.source);
                        console.log('2150 fetchLatestEmail() Text body preview:\n', parsed.text?.substring(0, 150));

                        strResponse = parsed.text?.substring(0, MAINLENGTH)
                        try { 
                            jResponse=JSON.parse(strResponse);

                            console.log('2152 fetchLatestEmail() main client ', jResponse.client);
                            console.log('2154 fetchLatestEmail() main year ', jResponse.year);
                            console.log('2156 fetchLatestEmail() main #txn ', jResponse.sheetCells ? jResponse.sheetCells.length : -1);

                        } catch(e) { console.error("2153 fetchLatestEmail() txnMailer parsing eMail "+e.toString())}

                    } else console.error("2155 fetchLatestEmail() EMAIL txnMailer "+e.toString())

                } catch(e) { console.error("2151 fetchLatestEmail() EMAIL txnMailer "+e.toString())}                    
            }
        } finally {
            // Always release the lock
            lock.release();
        }
    } catch (err) {
        console.error('2155 fetchLatestEmail() IMAP Error:', err);

    } finally {
        // Close the connection cleanly
        console.log('2160 fetchLatestEmail() IMAP CONNECTION CLOSING');
        await imap.logout();
        console.log('2170 fetchLatestEmail() IMAP CONNECTION CLOSED with response #'+strResponse.length);
    }

    return strResponse;
}



