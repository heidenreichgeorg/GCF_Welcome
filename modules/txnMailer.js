
//import * as IMAP from 'imapflow'

const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');




const MAINLENGTH = 345678

//
// SUBJECT startswith mmddhhXXXXXXXXXXX
//
// with X being the hash of the concatenated string of mmddhh + client + year 
// such that one has to know the client and the year in order to obtain the right mail
// and the reader also has to know the hash pattern which can be specific for a client
//


function getClient() { 


    if (process && process.env) {

        return new ImapFlow({
            host: 'imap.strato.de',
            port: 993,
            secure: true, // Enforces implicit SSL/TLS for Port 993
            auth: {
                user: 'txnmailer@bexar.de', 
                pass: process.env.txnMailer
            },
            logger: false // Set to true if you want detailed IMAP protocol logs
        })
    }
    else {
        console.error("2101 EMAIL getClient no environment")
        return null;
    }

}

export async function fetchLatestEmail() {

    let client = getClient()
    let jResponse={}
    let strResponse="NO MAIL";

    try {

        console.log('2110 Connecting to STRATO IMAP server ['+process.env.txnMailer+']');

        // Connect to imap.strato.de
        await client.connect();
        console.log('2120 Connected to STRATO IMAP server.');

        // Acquire a lock on the INBOX
        const lock = await client.getMailboxLock('INBOX');
        try {
            console.log(`2130 MAILER Total messages in INBOX: ${client.mailbox.exists}`);

            // Fetch the latest message if the inbox is not empty
            if (client.mailbox.exists > 0) {
                const message = await client.fetchOne(client.mailbox.exists, {
                    envelope: true,
                    source: true // Raw email content for mailparser
                });

                try {
                    console.log('2140 Subject:', message.envelope.subject);
                    console.log('2142 From:', message.envelope.from[0].address);
                    console.log('2144 Date:', message.envelope.date);

                    // Parse the raw email source into readable text/HTML
                    const parsed = await simpleParser(message.source);
                    console.log('2150 Text body preview:\n', parsed.text?.substring(0, 150));

                    strResponse = parsed.text?.substring(0, MAINLENGTH)
                    try { 
                        jResponse=JSON.parse(strResponse);

                        console.log('2152 main client ', jResponse.client);
                        console.log('2154 main year ', jResponse.year);
                        console.log('2156 main #txn ', jResponse.sheetCells ? jResponse.sheetCells.length : -1);

                    } catch(e) { console.error("2153 EMAIL txnMailer parsing eMail "+e.toString())}

                } catch(e) { console.error("2151 EMAIL txnMailer "+e.toString())}

            }
        } finally {
            // Always release the lock
            lock.release();
        }
    } catch (err) {
        console.error('2155 IMAP Error:', err);

    } finally {
        // Close the connection cleanly
        console.log('2160 IMAP CONNECTION CLOSING');
        await client.logout();
        console.log('2170 IMAP CONNECTION CLOSED with response #'+strResponse.length);
    }

    return strResponse;
}



