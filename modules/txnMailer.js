
const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');

//
// SUBJECT startswith mmddhhXXXXXXXXXXX
//
// with X being the hash of the concatenated string of mmddhh + client + year 
// such that one has to know the client and the year in order to obtain the right mail
// and the reader also has to know the hash pattern which can be specific for a client
//


function getClient() { 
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

export async function fetchLatestEmails() {

    try {
        let client = getClient()

        console.log('1010 Connecting to STRATO IMAP server ['+process.env.txnMailer+']');

        // Connect to imap.strato.de
        await client.connect();
        console.log('1020 Connected to STRATO IMAP server.');

        // Acquire a lock on the INBOX
        const lock = await client.getMailboxLock('INBOX');
        try {
            console.log(`1030 MAILER Total messages in INBOX: ${client.mailbox.exists}`);

            // Fetch the latest message if the inbox is not empty
            if (client.mailbox.exists > 0) {
                const message = await client.fetchOne(client.mailbox.exists, {
                    envelope: true,
                    source: true // Raw email content for mailparser
                });

                console.log('1040 Subject:', message.envelope.subject);
                console.log('1040 From:', message.envelope.from[0].address);

                // Parse the raw email source into readable text/HTML
                const parsed = await simpleParser(message.source);
                console.log('1050 Text body preview:', parsed.text?.substring(0, 150));
            }
        } finally {
            // Always release the lock
            lock.release();
        }
    } catch (err) {
        console.error('1031 IMAP Error:', err);
    } finally {
        // Close the connection cleanly
        console.log('1060 IMAP CONNECTION CLOSING');
        await client.logout();
        console.log('1070 IMAP CONNECTION CLOSED');
    }
}

fetchLatestEmails();

