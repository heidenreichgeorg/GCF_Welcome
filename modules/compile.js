
// type into below shell   npm run dev
// whch will start the server
// then make URL with the page  "Buchungen GrundbesitzKG" by pressing "Absenden" / "Submit Query"
// and then click the LOCAL link


// all JSONs - substitute INVEST with ACCUMULATE if an extra value is augmenting an existing asset


// OPEN
// generate monthly SALDO for partner account - inserting a virtual booking to an interest members
// ! assume at least one transaction per month !!
// stores it in the account structure but cannot reproduce it in the TXNReceipt page


// SETTING THIS WILL VIOLATE PRIVACY AT THE ADMIN CONSOLE !!! 
const debugFlagEquity=false;

const debugFlagReport=false;
const debugFlagTax=false;


const debugFlag=false;
const debugFlagAssets=false;
const debugFlagRegular=null;

const debugFlagPreBook=false;


/* global BigInt */


// K2 accounts must go first in EQLIAB
// K2.xbrl = ??limitedLiablePartners.VK  
// equity accounts must always have the same partner sequence
// CAN ONLY DOCUMENT UP TO SIX PARTNERS


// table parsing
const CEND= '|';
const CSEP = ';';

const J_DATE = 1; // date column
const J_ACCT = 6; // first account
const J_MINROW=7;


const Account = require('./account');

const Compiler = require('./compile.js' );


//const Money = require('./money'); // currency representation 20261101
import { bigAssetValueChange, bigAssetValueIndex, bigEUMoney, sCents2EU }  from './money';
import { X_ASS_RECEIV, X_JOINTLOSS }  from '../modules/terms';

const HTMLSPACE=" "; 

// first character in Asset definition records
const PFX_ASSETS = 'A';


// OBSOLETE extra XML pattern
// SYNTHETIC
const xbrlAssets = "de-gaap-ci_bs.ass";
const xbrlFixed = "de-gaap-ci_bs.ass.fixAss";
const xbrlEqLiab = "de-gaap-ci_bs.eqLiab";
const xbrlEqlInc = "de-gaap-ci_bs.eqlInc";
const xbrlEqlReg = "de-gaap-ci_bs.regularIncome";



// Language de_DE
let de_DE = {
    // Bilanz nach HGB
    assets:'Aktiva',
    tanfix:'Sachanlagen',
    finfix:'Finanzanlagen',
    fixed:'Anlagevermögen',
    cash:'Bargeld',
    bank:'Bankkonto',
    money:'Bargeld/Bank',
    rec:'Forderungen',
    curr:'Umlaufvermögen',
    eqliab:'Passiva',
    eq_income:'st. Ergebnis',
    eq_tax:'Steueranteil',
    eq_next:'Folgejahr',
    eq_loss:'Verlust',
    equity:'Eigenkapital',
    liab:'Fremdkapital',
    liabother:'Sonstige Verb.',
    eqfix:'Festkapital',
    eqpart:'Kommanditkapital',
    velimp:'Kommanditisten-VK',
    veulip:'Komplementär-VK',
    capReport:"Kap.Entwicklung",
    income:"Gewinn",
    closing:"Einkommen",
    
    thereof:"davon",
    reportYear:"Berichtsjahr",


    // Berichtstypen
    AcctOpen:"Kontenspiegel Eröffnung",
    AcctClose:"Kontenspiegel Abschluss",
    AcctNext:"Kontenspiegel Folgejahr",
    AcctHistory:"Kontoauszug",
    Assets:"Aktiva",
    AssetList:"Anlagespiegel",
    BalanceOpen:"Eröffnungsbilanz",
    DashBoard:"Ansicht / Aktion wählen",
    AccountHistory:"Kontenverlauf",
    AccountHistoryAssets:"Verlauf Vermögen",
    AccountHistoryEqLiab:"Verlauf Kapital",
    IncomeUsed:"Ergebnisverwendung",
    GainlossHGB:"Ergebnis HGB275A2",
    BalanceClose:"Bilanz mit Gewinn",
    BalanceNext:"Bilanz Folgejahr",
    GainLoss:"Gewinn/ Verlust",
    Gain:"Gewinn",
    History:"Buchungen",
    Patterns:"Vorlagen",
    Status:"Status",
    Transaction:"Eingabe",
    Sum:"Summe",

    // Anlagen
    AssetIdent: "Kennzeichen",
    AssetType:  "Anlagegut",
    AssetCost:  "Anschaffungsk.",
    AssetNumber:"Anzahl",
    AssetRemain:"Zeitwert",
    AssetPrice: "Stückkosten",
    AssetGain: "Ertrag",

    // GainLoss GuV
    Carry4Loss:  "Verlustvortrag",
    Expenses:    "Ausgaben",
    PaymentsIn:  "Einzahlungen",
    NextYear:    "Folgejahr",
    VariableCap: "Variables Kapital",
    CapGainTax:  "KapErtragSt",
    CapGainSoli: "KapErtragStSoli",
    Revenue:     "Umsatz",
    OpCost:      "Betriebsaufwand",
    DirectCost:  "zurechenb. Kosten",
    GrossYield:  "Rohertrag",
    Distribute:  "nach Schlüssel zu ver",
    DirectCost:  "zurechenb. Kosten",
    Depreciation:"Abschreibung",
    OtherOTC:    "betriebl. Nebenkosten",
    OtherRegular:"sonstig.betr.Aufwand",
    RegularOTC:  "Betriebserfolg",
    RegularNet:  "Betriebsergebnis",
    RegularFIN:  "Finanzergebnis",
    RegularEQUITY:"WP-Ergebnis",
    PartYield:   "Beteiligungsergebnis",
    FinSale:     "Wertpapier-VK",
    NetInterest: "Zinseinnahmen",
    InterestCost:"Zinskosten",
    IncomeTax:   "Einkommensteuer",
    CapTax:      "Ertragssteuer",
    Tax:         "Steuern",
    NetIncome:   "Netto-Gewinn",
    PaidTax:     "Steuerforderung",
    TradePayable:"Verbindlichkeiten aLuL",
    FinYield:    "außerordentl.Ergebnis",
    OpAssets:    "betriebsnotw.Vermögen",
    AvgCurrent:  "mittl. Umlaufvermögen",
    OpCapital:   "betriebsnotw.Kapital",
    TaxClaims:   "Steuerforderung",
    SecLosses:   "Verlust AnlVK",
    CapMargin:   "Kapitalrendite",

    // Buttons
    Address:"Adresse",
    Book: "Buchen",
    Closing:"Abschluss",
    Diagram:"Diagramm",
    Display:"Anzeigen",
    Month:"Monat",
    Quarter:"Quartal",
    Year:"Jahr",
    Transfer:"Überweisung",
    Transaction:"Buchung",

    // Anlage
    AssetIdISIN:"Name/WKN",
    AcquisitionDate:"Kaufdatum",
    AcquisitionPrice:"Kaufpreis",
    Init:"Anfangswert",
    Close:"Abschluss",
    Next:"Folgejahr",

    // Partner
    Name:"Name",
    Credit:"Einlagen",
    Debit:"Entnahmen",
    YearEnd:"Endstand",

    // Status
    Date:"Datum",
    Recipient:"Empfänger",
    Reason:"Grund",
    TXNType:"Buchungssatz"
}
// GH2026 UPDATE module.exports['de_DE']=de_DE;
let jLastTransaction={};



// main response object
// SCHEMA-part
// must also repeat under terms.js !!!!
const COLMIN=2;
const D_Schema = "Schema"; // includes .Names .Numbers .total .assets .eqliab  N1.author N2.residence  I1.iban I2.register I3.taxnumber  K1.reportYear K2.client
const D_XBRL   = "XBRL";
const D_SteuerID = "SteuerID";
const D_Equity = "Kapital";
// TRANSACTIONS-part
const D_Balance= "Bilanz";
const D_History= "Historie";
const D_Partner= "PartnerR";
const D_PreBook= "Vorgemerkt";
const D_SHARES = "Anteile";
const D_Report = "Report";
const D_FixAss = "Anlagen";
const D_Muster = "Muster";
const D_Adressen="Adressen";
const D_Page = "Seite";   // client register reference author

const D_INITIAL=1; // erste Zelle in der Eröffnungszeile





function bigCost(idnt,nmbr,init) {
    var units = 1n;
    var iCost = 100n;
    try { units = BigInt(nmbr); } catch(e) {console.dir("0485 bigCost "+idnt+" VALUE("+init+"): strange units format "+nmbr); }
    try { iCost = BigInt(init); } catch(e) {console.dir("0483 bigCost "+idnt+" UNITS("+nmbr+"): strange value format "+init); }
    try {
        if(units>0n) {
            iCost = BigInt(iCost / units);
        }
    } catch(err) { console.dir("0481 bigCost "+idnt+"COST("+init+"):"+iCost+" each of "+units); }
    return iCost;

}







//import { argv } from 'process';
var autoSave=36000000; // seconds, defaults to ten-hourly-save


// XBRL
function initBalance() {

    var balance = [];

    balance[D_Balance]={};
    balance[D_History]={};
    balance[D_Schema]= {};
    balance[D_FixAss]= {};
    balance[D_Partner]={}; 
    balance[D_PreBook]=[];
    
    balance[D_Report]={
        xbrlTanFix : { level:3, xbrl: "de-gaap-ci_bs.ass.fixAss.tan", de_DE:'Sachanlagen'},
        xbrlFinFix : { level:3, xbrl: "de-gaap-ci_bs.ass.fixAss.fin", de_DE:'Finanzanlagen'},
        xbrlFixed  : { level:2, xbrl: "de-gaap-ci_bs.ass.fixAss", de_DE:'Anlagevermögen'},
        abrlABank:   { level:4, xbrl: "de-gaap-ci_bs.ass.currAss.cashEquiv.bank", de_DE:'Bankkonto'},
        abrlAmoney:  { level:3, xbrl: "de-gaap-ci_bs.ass.currAss.cashEquiv", de_DE:'Geldinstr.'},
        xbrAuxUtils: { level:4, xbrl: "de-gaap-ci_bs.ass.currAss.receiv.trade", de_DE:'LuL Forderungen'},     
        xbrlPaidTax: { level:4, xbrl: "de-gaap-ci_bs.ass.currAss.receiv.other.otherTaxRec", de_DE:'gezahlte Steuer'},     
        // KESO KEST AQST= de-gaap-ci_bs.ass.currAss.receiv.other.otherTaxRec.CapTax 
        xbrlSecLoss:{  level:4, xbrl: "de-gaap-ci_bs.ass.currAss.receiv.unpaidCapital", de_DE:'Aktienverluste'}, // GH20230910
        //                used in json de-gaap-ci_bs.ass.currAss.receiv.unpaidCapital
        xbrlArec:  {   level:3, xbrl: "de-gaap-ci_bs.ass.currAss.receiv", de_DE:'Forderungen'},
        xbrlAcurr:  {  level:2, xbrl: "de-gaap-ci_bs.ass.currAss", de_DE:'Umlaufvermögen'},
        xbrlAssets :{  level:1, xbrl: "de-gaap-ci_bs.ass", de_DE:'Aktiva'},
        divider:    {  level:0, xbrl: "", de_DE:''},
        xbrlLother: {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.liab.other", de_DE:'Sonstige Verb.'},
        xbrlLAuxUtils: {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.liab.advPaym", de_DE:'Verb LuL'},
        xbrlLloan:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.liab.bank", de_DE:'Darlehen'},
        xbrlLshare: {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.liab.shareholders", de_DE:'Gesell.Darlehen'},
        xbrlLiab:   {  level:2, xbrl: "de-gaap-ci_bs.eqLiab.liab", de_DE:'Fremdkapital'},
        
        xbrlEqfix:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.unlimitedLiablePartners.FK", de_DE:'Festkapital'},
        xbrlEqlim:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.limitedLiablePartners.KK", de_DE:'Kommanditkapital'},
        xbrlEVulp:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.unlimitedLiablePartners.VK", de_DE:'Komplementär-VK'},
        xbrlEVlim:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.limitedLiablePartners.VK", de_DE:'Kommanditisten-VK'},
        xbrlEPRes:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.capRes", de_DE:'Kapitalrücklage'},
        xbrlUVAVA:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.unlimitedLiablePartners.accumLoss", de_DE:'Verlust FA Komplem.'},
        xbrlLVAVA:  {  level:3, xbrl: "de-gaap-ci_bs.eqLiab.equity.subscribed.limitedLiablePartners.accumLoss", de_DE:'Verlust FA Kommmand.'},
        xbrlEquity: {  level:2, xbrl: "de-gaap-ci_bs.eqLiab.equity", de_DE:'Eigenkapital'},
        xbrlRegFin: {  level:3, xbrl: "de-gaap-ci_is.netIncome.regular.fin", de_DE:de_DE.RegularFIN},      
        xbrlRegOTC: {  level:3, xbrl: "de-gaap-ci_is.netIncome.regular.operatingTC", de_DE:de_DE.RegularOTC},      
        xbrlRegular:{  level:2, xbrl: "de-gaap-ci_is.netIncome.regular", de_DE:'Gewinn/Verlust'},     
        xbrlEqLiab :{  level:2, xbrl: "de-gaap-ci_bs.eqLiab", de_DE:'Passiva'}, // see HGBBeginYear.html HGBRegular.html
        xbrlIncome: {  level:1, xbrl: "de-gaap-ci_bs.eqLiab.income", de_DE:'Passiva Gewinn'},
        // see sendBalance(), CloseAndSave.htmlReport.xbrlIncome.closing.split(CSEP);
        //xbrlNIP:    {  level:1, xbrl: "de-gaap-ci_bs.eqLiab.equity.netIncomePartnerships", de_DE:'Einkommen'},
        // 20220123 previous row is synthetic, from KernTax for HGBRegular
        
    };
    // subscribed.limitedLiablePartners.accumLoss

    return balance;
}



export function compile(sessionData) {

    let creditorsT=sessionData.creditorsT;

    let logT=sessionData.logT;
    let aoaCells=sessionData.sheetCells;
    let strTimeSymbol=sessionData.strTimeSymbol;


    let strOpenTXN=sessionData.strOpen;
    var jOpenTXN; 
    try {
        if(strOpenTXN) jOpenTXN = JSON.parse(strOpenTXN);
    } catch(o) { console.error ("compile() strOpen format:"+o) }


    var result = initBalance();
    
    result[D_Muster] = logT;
 
    result[D_Adressen] = creditorsT;

    // digest aoaCells and write into balance object
    var firstLine=1;

    if(aoaCells && aoaCells.length>J_MINROW) {

        var numLines=aoaCells.length;

        let lastLine = aoaCells[numLines-1];
        let jlastTID = lastLine[0];
        let client=sessionData.client;
        let year=sessionData.year;
        if(year && client) {
            if(!jLastTransaction[client]) jLastTransaction[client]={ };
            let jClientTID = jLastTransaction[client];
            jClientTID[year]=jlastTID;
            if(debugFlagReport) console.log("0100 compile.compile() LAST TXN includes "+lastLine[1]+" "+lastLine[3]);
            if(debugFlagReport) console.log("0100 compile.compile() LAST TXN "+jlastTID);
        } else console.log("0101 compile.compile() LAST TXN "+lastLine[0]);



        // GH TRANSACTION START AFTER SVEN ROWS OF DECLARATIONS
        if(numLines>J_MINROW) {

            result[D_SteuerID] = {};
            result[D_Schema] = {};
            result[D_PreBook] = [];
            try {
                var iAssets=0;
                var iEqLiab=0;
                var iTotal=0;

                var lMonth=1; 
                // counter for Interests

                // print all lines
                aoaCells.forEach((row,lineCount) => {

                    // GH aoaCells must have a last line as a booking transaction
                    let isLastLine = (lineCount+1>=aoaCells.length); 
                    
                    if(debugFlagReport>3) console.log("0110 compile.compile "+JSON.stringify(row));
                        
                    var column;
                    var key=row[0];



                    if(key && key==='N') {
                        const aNames=row;
                        result[D_Schema].Names=aNames;
                        result.writeTime = strTimeSymbol;
                        if(debugFlag>1) console.log("N at "+result.writeTime);
                        var column;
                        for(column=0;column<aNames.length && !(aNames[column].length>0 && aNames[column].length<4 && aNames[column].includes(CEND));column++) {
                            var rawName=aNames[column];
                            if(rawName && rawName.length>=COLMIN && column>=J_ACCT) {
                                var aName=rawName.trim();
                                if(debugFlag>1) console.log("N "+aName);
                                if(aName==='ASSETS') { iAssets=column;
                                    result[D_Schema].assets=column;
                                } else if(aName==='EQLIAB') { iEqLiab=column;
                                    result[D_Schema].eqliab=column;
                                } else 
                                    result[D_Balance][aName] = aName;
                            }                    
                        }
                        iTotal=column;
                        result[D_Schema].total=column;

                        // N1.author N2.residence  I1.iban I2.register I3.taxnumber  K1.reportYear K2.client
                        result[D_Schema].author    = row[2];
                        result[D_Schema].residence = row[3];


                        // GH20211015 result[D_Schema]={ "Names": aNames }; crashes  for whatever reason                      
                        if(debugFlagAssets) console.log("0114 SCHEMA N assets="+iAssets+ " eqLiab="+iEqLiab+ " Total="+iTotal);
                        
                    }
                    else if(key && key==='C') {
                        const aDesc=row;
                        result[D_Schema]["Desc"]=aDesc;

                    }
                    else if(key && key==='I') {
                        // N1.author N2.residence  I1.iban I2.register I3.taxnumber  K1.reportYear K2.client
                        result[D_Schema].iban   =  row[1];
                        result[D_Schema].register= row[2];
                        result[D_Schema].taxnumber=row[3];
                    }
                    else if(key && key==='K') {
                        // N1.author N2.residence  I1.iban I2.register I3.taxnumber  K1.reportYear K2.client
                        result[D_Schema].reportYear= sessionData.year; //row[2]; GH20230402
                        result[D_Schema].client    = row[3];
                        result[D_Schema].Numbers= row;  // 20251228
                    }
                    else if(key && key.startsWith(PFX_ASSETS)) { // AEifelweg oder ADach
                        if(debugFlagAssets) console.log("0270 compile.compile ASSET  "+row);
                        const assetInfo = row;
                        if(assetInfo.length>=J_ACCT) {
                            var info = assetInfo[0].substring(1);
                            var date = assetInfo[1];
                            var idnt = assetInfo[2];
                            var orig = bigEUMoney(assetInfo[3]); // bigEUMoney AnschaffungsK parse huge EN format string
                            var nmbr = assetInfo[4];
                            var rest = assetInfo[5];
                            var iRest = bigEUMoney(rest);


                            if(idnt && idnt.length>COLMIN && nmbr && nmbr.length>0) {
                                var iDepr =bigAssetValueChange(assetInfo,J_ACCT,iAssets,result[D_XBRL]);
                                var icost =bigCost(idnt,nmbr,orig); // unit cost
                                result[D_FixAss][idnt]={ "info":info,
                                                         "date":date, 
                                                         "idnt":idnt,
                                                         "orig":""+orig,
                                                         "nmbr":nmbr,
                                                         "rest":""+iRest,                                                         
                                                         "cost":""+icost,
                                                         "depr":""+iDepr, // GH20261017
                                                         "gain":"0" }; // GH20230303
                                if(debugFlagAssets) console.log("0280 ASSET  "+idnt+" original€"+result[D_FixAss][idnt].orig+ " for #"+nmbr+"pieces at "+icost+ " each - at current big value "+iRest+" with annual write-off by "+sCents2EU(iDepr));                                
                            }
                        }
                    } // A...
                    else if(key && key==='X') {

                        // GH20220126
                        var xRow=[];
                        var column;
                        for(column=0;column<row.length;column++) { let strCell=row[column]; if(!strCell) strCell=""; xRow.push(strCell.trim()); }
                        result[D_XBRL]=xRow;
                        firstLine=1;
                    }
                    else if(key && key==='E') {
                        result[D_Equity]=row;
                    }
                    else if(key && key==='S') {
                        result[D_SHARES]= row;
                    }
                    else if(key && key==='R') {

                    }
                    else if(key && key==='P') {
                        // tax subject identifier
                        result[D_SteuerID]=row;
                    }
                    else if(key && parseInt(key)>0) {     // value greater zero gets processed  as a transaction
                        
                        

                        const MINTXN=5; // elements in a TXN
                        var jHistory = result[D_History];
                        //if(debugFlag>1)        console.log("\n0300 BOOK "+row.join(CSEP));

                        if(row.length>MINTXN && result[D_Schema].Names){
                            try {
                                var aLine = row;
                                var gNames = result[D_Schema].Names;
                                var gDesc  = result[D_Schema].Desc;

                                if(debugFlagReport) {
                                    console.log("0300 BOOK  "+aLine.join(';'));
                                    console.log("0300 NAMES "+gNames.join(';'));
                                }


                                
                                jHistory[lineCount]=aLine;
                                if(firstLine) {
                                    
                                    try {
                                        // opening balance lines
                                        for(var xColumn=0;xColumn<gNames.length;xColumn++) {
                                            var rawName = gNames[xColumn].trim(); // 20230120
                                            var accNumber = result[D_Schema].Numbers[xColumn]; // 20251228
                                            var xbrl = result[D_XBRL][xColumn];
                                            var xdesc=""+xColumn; if(gDesc && gDesc[xColumn]) xdesc=gDesc[xColumn];
                                            if(rawName && rawName.length>1) {
                                                result[D_Balance][rawName] = Account.makeAccount(rawName,xbrl,xdesc,xColumn,accNumber);
                                                if(debugFlagReport) console.log("0302 makeAccount("+rawName+","+xbrl+","+xdesc+","+xColumn+"  "+accNumber+")");
                                            }
                                            else if(debugFlagReport) console.log("0303 compile could not use makeAccount(xbrl="+xbrl+" xdesc="+xdesc+" xColumn="+xColumn+")");

                                            
                                        };
                                    } catch(err) { console.dir("0301 FIRST REGULAR TXN INPUT "+err); }
                                }

                                if(aLine.length>0) { // transaction line must be an array
                                    var column=0;

                                    let strDate = aLine[J_DATE];
                                    let aDate=strDate.split('-');
                                    let iMonth=0; if(aDate.length>0 && aDate[1] && parseInt(aDate[1])>0) iMonth=parseInt(aDate[1]);

                                    if(iMonth>0 || firstLine>0) // proper month>0 OR firstLine
                                    {

                                                if(iMonth>0) {
                                                        
                                                        if((iMonth>lMonth) || isLastLine) {
                                                            if(debugFlag>1) console.log("0304 NEXT ("+iMonth+">"+lMonth+")");
                                                            lMonth++; // repeat until lMonth === iMonth !! 
                                                            // assume at least one transaction per month !!

                                                            // INTEREST 4% fixed
                                                            // book interest for certain EQLIAB accounts
                                                            // i=4% means monthly factor of 1/3
                                                            const FOURPERCENT = 4n;
                                                            const MONTHLYQUOTE = 1200n;

                                                            if(iEqLiab>0) {
                                                                for(let eqVar=iEqLiab+1;eqVar<iTotal;eqVar++) {
                                                                    
                                                                    let acName=gNames[eqVar];
                                                                    if(acName && acName.length>1) {
                                                                        var xbrl = result[D_XBRL][eqVar];
                                                                        if((xbrl=='de-gaap-ci_bs.eqLiab.equity.subscribed.limitedLiablePartners.VK') ||  //  LL PARTNERS VARIABLE KAP
                                                                           (xbrl=='de-gaap-ci_bs.eqLiab.equity.subscribed.limitedLiablePartners.KK') ) //  LL PARTNERS FIXED KAP
                                                                        //if(xbrl.startsWith('de-gaap-ci_bs.eqLiab.liab'))  //  KAUTION
                                                                        {
                                                                            var account = result[D_Balance][acName];
                                                                            let bigSaldo = Account.bigSaldo(account);
                                                                        
                                                                            let prevInterest = (account && account.interest) ? BigInt(parseInt(account.interest)) : 0n;
                                                                            let currInterest = (bigSaldo * FOURPERCENT) / MONTHLYQUOTE;
                                                                            account.interest = ""+(prevInterest + currInterest).toString();
                                                                            if(debugFlag>1) console.log("0306 INTEREST "+ acName+"  "+bigSaldo + "-> 4%= "+ currInterest+" + "+prevInterest+" => "+account.interest);
                                                                            result[D_Balance][acName] = account;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                }


                                        if(debugFlag) console.log("\n 0308 BOOK ("+iMonth+")"+row.join(CSEP));
                                        

                                        // NORMAL TRANSACTION PROCESSING: DISTRIBUTE TO EACH ACCOUNT
                                        aLine.forEach(strAmount => {
                                            if(debugFlagReport>3) console.log("0310 init "+strAmount);
                                            if(column>=J_ACCT && strAmount && strAmount.length>0) {
                                                var acName = gNames[column];
                                                if(acName && acName.length>1) {
                                                    if(firstLine) {
                                                        // initialize the values with 0,00 if nothing is specified
                                                        if(strAmount==null || strAmount.length==0) strAmount="0";
                                                        else if(!(strAmount==="0"))  if(debugFlagReport) console.log("0310 FIRSTLINE OPEN "+acName+"="+strAmount);


                                                        // if OPEN YYYY gound: then initialize accounts and modify the sheetCells
                                                        if(jOpenTXN && jOpenTXN[acName] && jOpenTXN[acName].length>0) {
                                                            try { 
                                                                strAmount = sCents2EU(BigInt(jOpenTXN[acName]))
                                                                aLine[column] = strAmount; // GH2026122917A
                                                                // aoaCells[lineCount]=aLine; // GH2026122917B

                                                             }catch(b) {console.log("0311 FIRSTLINE OPEN "+jOpenTXN[acName]+":"+b.toString());} 
                                                             // GH20261229
                                                            console.log("0312 FIRSTLINE OPEN "+acName+"="+strAmount);

                                                        }
                                                    }
                                                    
                                                    try {
                                                        var account = result[D_Balance][acName];
                                                        if(account && account.xbrl) {
                                                            const iAmount = bigEUMoney(strAmount);
                                                            if(firstLine) {
                                                                try {
                                                                    result[D_Balance][acName] = Account.openAccount(account,iAmount);
                                                                    if(debugFlag>2) console.log("0316 open "+strAmount+"("+iAmount+")"
                                                                        +" for "+gNames[column]
                                                                        +"  = "+JSON.stringify(result[D_Balance][acName])
                                                                    );
                                                                } catch(err) { console.dir("0315 FIRST TXN BOOKING"+err); }
                                                            } else { 
                                                                try {
                                                                    result[D_Balance][acName] = Account.add(account,iAmount);
                                                                    if(debugFlag>2) console.log("0318 add  "+strAmount+"("+iAmount+")"
                                                                    +" to  "+gNames[column]
                                                                    +"  = "+JSON.stringify(result[D_Balance][acName]));
                                                                } catch(err) { console.dir("0317 REGULAR TXN BOOKING"+err); }
                                                            }
                                                        }
                                                    } catch(err) { console.dir("0313 REGULAR TXN INPUT "+err); }
                                                }
                                            }
                                            column++;
                                        })
                                    



                                        // BOOK ASSETS
                                        // Schema for asset line "2697211	2021-01-19	BAY001	INVEST	200	BAYR_1"
                                        let  refAcct = (aLine[3] && ((aLine[3].trim().length)>1)) ? aLine[3].trim() : null;
                                        if(refAcct) {
                                            let iAcc=iAccount(refAcct,result[D_Schema].Names);
                                            
                                            var date = aLine[1].trim();
                                            var idnt = aLine[2].trim(); 
                                            var nvst = aLine[3].trim();
                                            var nmbr = aLine[4].trim();
                                            var aset = aLine[5].trim(); // GH20261030 for ACCUMULATE: idnt
                                            if(debugFlagAssets>1 && iAcc>=J_ACCT) console.log("0320 compile: known account("+refAcct+"):  "+idnt+"  #"+iAcc+" with "+nmbr+" units.");

                                            // process YIELD, INVEST, SELL, WRITEOFF, ACCUMULATE, RENT (REGULAR)
                                            if(refAcct==='INVEST') {
                                                try {
                                                    var gain = "0";
                                                    try { gain = result[D_FixAss][idnt].gain; } catch(e) {}

                                                    var orig = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]);
                                                    try {


                                                        var icost = bigCost(idnt,nmbr,orig);
                                                        var info = result[D_FixAss][idnt].info;
                                                        result[D_FixAss][idnt]={"info":info,
                                                                                "date":date, 
                                                                                "idnt":idnt,
                                                                                "orig":""+orig,
                                                                                "nmbr":nmbr,
                                                                                "rest":""+orig,
                                                                                "cost":""+icost,
                                                                                "depr":"0", // GH 20261025
                                                                                "gain":gain}; // GH20230202

                                                    } catch(err) { console.dir("0323 SHEET LINE INVEST nvst="+nvst+" idnt="+idnt+" nmbr="+nmbr+"  orig="+orig+"  when making icost "+err); }

                                                    if(debugFlagAssets) console.log("0322 INVEST "+idnt+" for "+
                                                        sCents2EU(result[D_FixAss][idnt].rest)+ " for #"+nmbr+" at "+sCents2EU(icost));

                                                } catch(err) { console.dir("0321 SHEET LINE INVEST orig "+err); }
                                            }

                                            else if(refAcct==='SELL') {

                                                var gain = "0";
                                                try { gain = result[D_FixAss][idnt].gain; } catch(e) {}

                                                var iSel = parseInt(aLine[4].trim());
                                                var iamnt = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]);  // asset value change

                                                var orig = BigInt(result[D_FixAss][idnt].orig);
                                                var depr = BigInt(result[D_FixAss][idnt].depr);

                                                // sales reduce number of assets and amount of asset value
                                                var iNum = parseInt(result[D_FixAss][idnt].nmbr);
                                                var nmbr = iNum-iSel;
                                                var irest = BigInt(result[D_FixAss][idnt].rest);


                                                // GH20240301
                                                // REDUCE CURRENT COST FOR REMAINING PIECES OF THAT ASSET
                                                // was var iremn = irest+iamnt;
                                                var iremn = orig * BigInt(nmbr);


                                                // reduce cost basis for price per piece
                                                //var icost =bigCost(idnt,nmbr,orig);
                                                var icost =bigCost(idnt,nmbr,iremn);
                                                

                                                // SELL
                                                // GH20230923
                                                // REDUCE INITIAL PRICE FOR REMAINING PIECES OF THAT ASSET
                                                // GH20230923
                                                orig= ((orig*BigInt(nmbr)*10n)+4n)/BigInt(iNum*10);


                                                // GH20230923
                                                // REDUCE CURRENT COST FOR REMAINING PIECES OF THAT ASSET

                                                // OPEN
                                                // MUST VERIFY existing identifier
                                                var info = result[D_FixAss][idnt].info;
                                                result[D_FixAss][idnt]={"info":info,
                                                                        "date":date,
                                                                        "idnt":idnt,
                                                                        "orig":""+orig,
                                                                        "nmbr":nmbr,
                                                                        "rest":""+iremn,
                                                                        "cost":""+icost,
                                                                        "depr":""+depr, // GH 20261017
                                                                        "gain":gain }; // GH20230303
                                                if(debugFlagAssets) console.log(
                                                            "0324 SELL Asset "+idnt+"  "+iSel+" (giving "+sCents2EU(iamnt)+
                                                            ") from "+iNum+" resulting in "+
                                                            nmbr+" worth "+sCents2EU(iremn) + " at "+sCents2EU(icost)+" each");
                                            }

                                            else if(refAcct==='RENT') {

                                                try {
                                                    // income taxed as gross regular operations income ("betriebliche Einkuenfte")
                                                
                                                    // GH20261113
                                                    let sSender=aLine[2].trim();
                                                    let sAsset =aLine[5].trim();

                                                    // var iamnt = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]); // asset value change
                                                    var nAset = bigAssetValueIndex(aLine,J_ACCT,iAssets,result[D_XBRL]); // gross sales value column
                                                    // gets 13 for COGK, i.e. gross sales as the asset account index 

                                                    var nOTC = bigAssetValueIndex(aLine,nAset+1,iEqLiab,result[D_XBRL]); // regular OTC value column

                                                    if(debugFlagAssets) console.log("0352 RENT switches "+sSender+"  and  "+sAsset+ " to asset named ("+idnt+") gain in column "+nAset);


                                                    // GH20261119
                                                    // overriding to get net sales value
                                                    var iamnt = (nOTC>=J_ACCT && nOTC<iEqLiab && aLine[nOTC] && aLine[nOTC].length>0) ? bigEUMoney(aLine[nOTC]) :0n;
                                                    
                                                    if(debugFlagAssets) console.log("0352 RENT adds "+ aLine[nOTC] + " ("+iamnt.toString()+")to asset named ("+idnt+") with OTC in column "+nOTC);

                                                    if(result[D_FixAss]) {
                                                        if(result[D_FixAss][idnt]) {
                                                            var date = result[D_FixAss][idnt].date;
                                                            var iVal = result[D_FixAss][idnt].orig;
                                                            var nmbr =  result[D_FixAss][idnt].nmbr;
                                                            var depr = result[D_FixAss][idnt].depr;
                                                            var icurr = BigInt(result[D_FixAss][idnt].rest);
                                                            var iGain = 0n; try { iGain= BigInt(result[D_FixAss][idnt].gain); } catch(e) {
                                                                console.dir("0351 SHEET LINE RENT ("+idnt+"): "+err)
                                                            }

                                                            // GH 20261018
                                                            var iRent = iamnt; // GH2026114
                                                            // GH20250103 iamnt with rent type of payment increases the GAIN value, but not the REST value
                                                            bigAssetValueChange(aLine,nAset+1,iAssets,result[D_XBRL]); // yield on gain value 

                                                            var iCost = bigCost(idnt,nmbr,icurr);
                                                            // GH20230102 NEW cost is calculated as the REST price per number of units

                                                            if(debugFlagAssets) console.log("0352 RENT: processing("+iRent+") from ["+aLine.join('|')+"]");

                                                            // OPEN
                                                            // MUST VERIFY existing identifier
                                                            var info = result[D_FixAss][idnt].info;
                                                            result[D_FixAss][idnt]={"info":info,
                                                                                    "date":date,
                                                                                    "idnt":idnt,
                                                                                    "orig":iVal,
                                                                                    "nmbr":nmbr,
                                                                                    "rest":""+icurr, // GH 20261126
                                                                                    "cost":""+iCost, // GH 20261018
                                                                                    "depr":""+depr, // GH 20261017
                                                                                    "gain":""+(iGain+iRent) }; // GH20230303

                                                            if(debugFlagAssets) console.log("0352 RENT amount="+iamnt+" changes "+idnt+" in column "+nAset+" by "+iamnt+" adding up "+iRent+" to "+iGain+" and new gain "+result[D_FixAss][idnt].gain);

                                                        } else console.log("0353 RENT UNKNOWN "+idnt+" ASSET ENTRY");

                                                    } else {
                                                        console.log("0355 RENT UNKNOWN ASSET "+idnt);
                                                    }
                                                } catch(eRent) {if(debugFlagAssets) console.log("0357 RENT("+aLine[1]+") "+eRent.toString());}
                                                
                                            } else if(refAcct==='YIELD') {

                                                // income taxed under capital yield

                                                var iamnt = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]); // asset value change
                                                var nAset = bigAssetValueIndex(aLine,J_ACCT,iAssets,result[D_XBRL]); // asset value column

                                                if(result[D_FixAss]) {
                                                    if(result[D_FixAss][idnt]) {
                                                        var date = result[D_FixAss][idnt].date;
                                                        var iVal = result[D_FixAss][idnt].orig;
                                                        var nmbr =  result[D_FixAss][idnt].nmbr;
                                                        var depr = result[D_FixAss][idnt].depr;
                                                        var icurr = BigInt(result[D_FixAss][idnt].rest);
                                                        var iGain = 0n; try { iGain= BigInt(result[D_FixAss][idnt].gain); } catch(e) {
                                                            if(debugFlagAssets) console.dir("0321 SHEET LINE YIELD ("+idnt+"): "+err)
                                                        }

                                                        // GH 20261018
                                                        var iRest = icurr+iamnt;
                                                        var iYild = bigAssetValueChange(aLine,nAset+1,iAssets,result[D_XBRL]); // yield on gain value 
                                                        // GH20250103 iamnt with yield type of dividend payment increases the GAIN value

                                                        var iCost = bigCost(idnt,nmbr,icurr);
                                                        // GH20230102 NEW cost is calculated as the REST price per number of units

                                                        if(debugFlagAssets) console.log("0326 YIELD: processing("+iYild+") from ["+aLine.join('|')+"]");

                                                        // OPEN
                                                        // MUST VERIFY existing identifier
                                                        var info = result[D_FixAss][idnt].info;
                                                        result[D_FixAss][idnt]={"info":info,
                                                                                "date":date,
                                                                                "idnt":idnt,
                                                                                "orig":iVal,
                                                                                "nmbr":nmbr,
                                                                                "rest":""+iRest, // GH 20261018
                                                                                "cost":""+iCost, // GH 20261018
                                                                                "depr":""+depr, // GH 20261017
                                                                                "gain":""+(iGain+iYild) }; // GH20230303

                                                        if(debugFlagAssets) console.log("0326 YIELD amount="+iamnt+" changes "+idnt+" in column "+nAset+" by "+iamnt+" adding up "+iYild+" to "+iGain+" and new gain "+result[D_FixAss][idnt].gain);

                                                    } else console.log("0325 YIELD UNKNOWN "+idnt+" ASSET ENTRY");

                                                } else {
                                                    console.log("0323 YIELD UNKNOWN ASSET "+idnt);
                                                }
                                            } else if (refAcct==='ACCUMULATE') {
                                                idnt = aset; // GH20261030 in ACCUMULATE bookings: row[5] is the asset identifier
                                                try {
                                                    var iChange = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]);
                                                    try {

                                                        // this transaction is about augmenting some existing asset with value given in asset account column

                                                        var orig =  result[D_FixAss][idnt].orig;
                                                        var depr =  result[D_FixAss][idnt].depr;
                                                        var nmbr =  result[D_FixAss][idnt].nmbr;
                                                        var gain =  "0"; try { gain = result[D_FixAss][idnt].gain; } catch(e) {}
                                                        var iCost = BigInt(result[D_FixAss][idnt].cost);
                                                        var iCurr = BigInt(result[D_FixAss][idnt].rest);
                                                        var iRest=iCurr;

                                                        // try adding the augment value
                                                        try { iRest = iCurr + BigInt(iChange); } catch(e) {}

                                                        // shall also compute new unit cost
                                                        var iNum =  1n; try { iNum=BigInt(nmbr); } catch(e) {}
                                                        if(iNum!=0n)  iCost = iRest / iNum; 

                                                        var info = result[D_FixAss][idnt].info;
                                                        result[D_FixAss][idnt]={"info":info,
                                                                                "date":date, 
                                                                                "idnt":idnt,
                                                                                "orig":orig,
                                                                                "nmbr":""+iNum,
                                                                                "rest":""+iRest, 
                                                                                "cost":""+iCost,
                                                                                "depr":""+depr, // GH 20261017
                                                                                "gain":gain}; // GH20230202

                                                        if(debugFlagAssets) console.log("0328 ACCUMULATE amount="+iChange+" changes idnt="+idnt+" from "+sCents2EU(iCurr)+" to "+sCents2EU(result[D_FixAss][idnt].rest)+ " for #"+nmbr+" units at cost="+sCents2EU(iCost));

                                                    } catch(err) { 
                                                        console.dir("0327 SHEET LINE "+row.toString()); 
                                                        console.dir("0327  ACCUMULATE change="+iChange+" idnt="+idnt+" nmbr="+nmbr+"  orig="+orig+"  when making icost "+err);
                                                    }

                                                } catch(err) { console.dir("0329 SHEET LINE ACCUMULATE orig "+err); }                                


                                            } else if (refAcct==='WRITEOFF') {
                                                var iamnt = bigAssetValueChange(aLine,J_ACCT,iAssets,result[D_XBRL]); // asset value change

                                                if(result[D_FixAss]) {
                                                    if(result[D_FixAss][idnt]) {
                                                        var date = result[D_FixAss][idnt].date;
                                                        var iVal = result[D_FixAss][idnt].orig;
                                                        var depr = result[D_FixAss][idnt].depr;
                                                        var nmbr =  result[D_FixAss][idnt].nmbr;
                                                        var gain = "0"; try { gain = result[D_FixAss][idnt].gain; } catch(e) {
                                                            console.dir("0341 SHEET LINE WRITEOFF ("+idnt+"): "+err)
                                                        }
                                                        var icurr = BigInt(result[D_FixAss][idnt].rest);

                                                        // WRITEOFF type of dividend payment reduces the REST value
                                                        // GH20220108  amount reduces the CURRent value
                                                        var irest = icurr+iamnt;

                                                        // GH20220108 NEW cost is calculated as the INIT price per number of units
                                                        var icost = bigCost(idnt,nmbr,irest);
                                                        // GH20230102 NEW cost is calculated as the REST price per number of units

                                                        // OPEN
                                                        // MUST VERIFY existing identifier
                                                        var info = result[D_FixAss][idnt].info;
                                                        result[D_FixAss][idnt]={"info":info,
                                                                                "date":date, 
                                                                                "orig":iVal,
                                                                                "nmbr":nmbr,
                                                                                "idnt":idnt,
                                                                                "rest":""+irest,
                                                                                "cost":""+icost,
                                                                                "depr":""+depr, // GH 20261017
                                                                                "gain":gain }; // GH20230303
                                                        if(debugFlagAssets) console.log("0330 WRITEOFF amount="+iamnt+" changes "+idnt+" from "+sCents2EU(icurr)+" to "+sCents2EU(result[D_FixAss][idnt].rest));

                                                    } else console.log("0333 WRITEOFF UNKNOWN "+idnt+" ASSET ENTRY");
                                                    
                                                } else {
                                                    console.log("0331 WRITEOFF UNKNOWN ASSET "+idnt);
                                                }
                                            } else if(iAcc>0) {
                                                try {
                                                    const xbrl=result[D_XBRL][iAcc];
                                                    const xRegular=result[D_Report].xbrlRegular.xbrl;
                                                    if(xbrl && xbrl.startsWith(xRegular)) {
                                                        // GH20230202
                                                        if(debugFlagRegular) console.log("0332 compile: ("+aLine[iAcc]+") regular income:"+xbrl);
                                                        if(result[D_FixAss][idnt]) {
                                                            var iGain = BigInt(result[D_FixAss][idnt].gain);
                                                            result[D_FixAss][idnt].gain = ""+(iGain+bigEUMoney(aLine[iAcc]));
                                                            if(debugFlagRegular) console.log("0334 compile: Asset gain is "+sCents2EU(iGain));
                                                        }
                                                    }
                                                } catch(err) { console.dir("0335 SHEET LINE GAIN "+err); }
                                            } else {
                                                if(debugFlag>1) console.log("0340 compile: normal booking transaction");
                                            }
                                        } // end processing ASSETS with keyword   YIELD,SELL,INVEST,WRITEOFF,(REGULAR)
                                    



                                    // end general booking line from journal with proper month
                                    } else console.error("0311 Transaction Line is not an array "+JSON.stringify(aLine));

                                } else console.error("0309 Transaction Line is not an array "+JSON.stringify(aLine));
                                firstLine=null;               

                            } catch(err) { console.dir("0307 SHEET LINE INPUT "+err); }
                        }
                    }
                    else if(row.length>20) {
                        //if(!key || parseInt(key)==0) {                    
                        if(debugFlagPreBook) console.dir("0336 SHEET LINE PRE-BOOK "+JSON.stringify(row)); 
                        // row[1]=lineCount; // GH20231002 allow trace-back and put lineCount into date field
                        // result[D_PreBook].push(row);
                        // GH20261229
                    }
                });

                if(debugFlag>1) console.log("0338 compile: check partners");

                // process the partners
                var partners = {};
                if(result[D_SHARES] && result[D_XBRL] && result[D_Schema] &&  result[D_SteuerID] && result[D_Schema].eqliab>J_ACCT) {

                    var shares = result[D_SHARES];
                    var arrXBRL= result[D_XBRL];
                    var arrTaxID=result[D_SteuerID];
                    var gNames = result[D_Schema].Names;
                    var eqliab = result[D_Schema].eqliab;

                    var basis = shares[2];


    
    
/*          D_Partner[i] = { }
            compile
                    id:     # 0-(N-1)
                    fixCap  Name 'EKxx' Festkapital/KK
                    varCap  Name 'K2xx' var Kapital
                    resCap  Name RExx Rücklage
                    gain:   Nenner
                    denom:  Zaehler
                    iVar    #Spalte K2xx
                    iCap    #Spalte Fest/Kommanditkapital
                    iCap    #Spalte Rücklage
                    name    Name (Text in Spalte mit FK oder KK)

            sendBalance
                    cyLoss Laufende Verluste aus Veraeusserungen VAVA
                    keso
                    kest
                    income
                    otc
                    cap

                    netIncomeFin
                    netIncomeOTC
*/

                    // create partners structure

                    // K2 accounts must go first
                    // K2.xbrl = ??limitedLiablePartners.VK  
                    // equity accounts must always have the same partner sequence

                    var pNum=0;
                    for(var col=eqliab+1;col<shares.length;col++) {
                        if(shares[col] && arrXBRL[col].includes('limitedLiablePartners.VK')) {
                            var pShare = shares[col];
                            
                            if(isNaN(pShare)) pShare=" 0";                       
                            let partnerEntry={ 'id':pNum, 'varCap':gNames[col], 'gain':pShare, 'denom':basis, 'iVar':col, 'taxID':arrTaxID[col] };
                            partners[pNum]=partnerEntry;
                            pNum++; // GH20220206 
                            if(debugFlag>1) console.log("0340 compile: PARTNER "+JSON.stringify(partnerEntry));

                        }
                    }

                    if(arrXBRL) {
                        pNum=0;
                        for(var col=eqliab+1;col<shares.length;col++) {
                            var acc = arrXBRL[col];
                            if(shares[col] && (acc.includes('limitedLiablePartners.KK') || acc.includes('limitedLiablePartners.FK'))) {
                                partners[pNum].fixCap=gNames[col];
                                partners[pNum].iCap=col;
                                partners[pNum].name=shares[col];
                                pNum++;
                                if(debugFlag>1) console.log("0342 compile: FIXED"+pNum);
                            }
                        }


                        pNum=0;
                        for(var col=eqliab+1;col<shares.length;col++) {
                            var acc = arrXBRL[col]+" ";
                            if(acc.includes('eqLiab.equity.capRes')) {
                                partners[pNum].resCap=gNames[col];
                                partners[pNum].iRes=col;
                                pNum++;
                                if(debugFlag>1) console.log("0344 compile: CAP RES"+pNum);
                            }
                        }
                    } else console.log("0343 compile: NO arrXBRL for PARTNERS");


                    /*
                    // VAVA VKxx Verluste Verlustvortrag
                    try {
                        if(arrEQUI) {

        // CREATE SYNTHETIC VKXX accounts 

        //                    display losses as booked over the year
                            pNum=0;
                            for(var col=eqliab+1;col<shares.length;col++) {
                                if(shares[col] && arrEQUI[col] && arrEQUI[col].includes('limitedPartners.VK') && 
                                    arrXBRL[col].includes('limitedLiablePartners.accumLoss')) {
                                    var glShare = shares[col];
                                    if(isNaN(glShare)) glShare=" 0";                       
                                    let vName = gNames[col];
                                    let vkxx = result[D_Balance][vName];
                                    partners[pNum].vaName=vName;                             // Name d Kontos für eigene Verluste aus Verkaeufen von Aktien
                                    partners[pNum].vaBook=vkxx?Account.getChange(vkxx):{'cents':0}; // Betrag - eigene Buchungen aus Verkaeufen von Aktien  MUSS NULL
                                    partners[pNum].glShare=glShare;                          // Anteil des Gesellschafters an Verlusten und Gewinnen
                                    partners[pNum].vaColumn=col;                             // Spalte - eigene Verluste aus Verkaeufen von Aktien 

                                    let monNYLoss = addEUMoney(vkxx.init,{'cents':p_cyLoss[pNum]});

                                    console.log("NEW VKxx  #"+pNum+"  "+p_cyLoss[pNum]+"+"+vkxx.init+"="+moneyString(monNYLoss));

                                    partners[pNum].nyLoss=moneyString(monNYLoss);

                                    pNum++;
                                }
                            }
                        } else console.log("compile: NO EQUITY list for partners");
                    } catch(err) { console.dir("compile: ERR EQUITY list for partners"+err); }
                    */

                    
                } else console.log("0341 compile.compile: NO PARTNERS");


                result[D_Partner]=partners;
                if(debugFlagReport) 
                    for (let i in partners) { console.log("0346 compile Partner("+i+") "+JSON.stringify(partners[i])); }

            } catch (err) {
                console.error('0125 compile.js compile:'+err);
                console.dir('0125 compile.js compile:'+err);
            }

            if(debugFlag) console.log("0129 compile.compile.Schema="+JSON.stringify(Object.keys(result[D_Schema])));

        } else console.error('0111 compile.js compile NO BALANCE');

    } else console.error('0101 compile.js compile NO aoaCells');



    for(let key in result) {
        if(debugFlag) console.log('0348 compile.js compile() -> balance['+key+']'); 
    }

    if(debugFlag) console.log("0350 COMPILED = "+JSON.stringify(Object.keys(result)));


    let balance = sendBalance(result);

    
    //if(debugFlag) console.log("0390 COMPILED         = "+JSON.stringify(Object.keys(balance)));
    if(debugFlag) console.log("0360 COMPILED HISTORY = "+JSON.stringify(Object.keys(balance[D_History])));
    if(debugFlagPreBook) console.log("0390 COMPILED PRE_BOOK = "+JSON.stringify(balance[D_PreBook]));

    if(debugFlagReport) { 
        let jHistory=balance[D_History];
        Object.keys(jHistory).map((lineNo) => (debugFlag ? console.log("0392 #"+lineNo+"= "+JSON.stringify(jHistory[lineNo])):"")) }

    return balance;

}



export function isSameFY(year) 
{
    let numYear=unixYear();
    if(debugFlag) console.log("isSameFY"+numYear);
    if(parseInt(year)>numYear-1) return true;
    return (parseInt(year)==numYear) 
}
// GH2026 UPDATE  module.exports['isSameFY']=isSameFY;



function unixYear() {
    return new Date(Date.now()).getUTCFullYear();
};

function iAccount(strAccountName,arrAcctNames) {
    let index=0;
    try {
        index=parseInt(arrAcctNames.map((strName,i) => (strAccountName==strName?(""+i):" ")).join('').trim());
        if(debugFlag) console.log("     iAccount("+strAccountName+") = "+index);
    } catch(e) {
        console.error("compile.iAccount("+strAccountName+") failed.");
    }
    return index;
}

// in gResponse generate a copy of the balance, with all accounts closed 
// and GAIN LOSS being distributed to partners
// INPUT balance is a structure with elements: D_Balance, D_History D_Schema D_Partner D_PreBook D_XBRL D_SteuerID  D_Report
// D_Balance is a structure of Accounts
function sendBalance(balance) {
    
    var gResponse = {}; 

    let bAccounts = balance[D_Balance];
    gResponse[D_Balance]={}; 
    let gross  = gResponse[D_Balance];

    let bHistory = balance[D_History];
    gResponse[D_History]={}; 
    let txns = gResponse[D_History];

    var arrXBRL= balance[D_XBRL];
    gResponse[D_XBRL]=balance[D_XBRL];
    
    gResponse[D_Schema]={};
    var gNames = balance[D_Schema].Names;

    let partners=balance[D_Partner];
    gResponse[D_Partner]=partners;

    let preBooked=balance[D_PreBook];
    gResponse[D_PreBook]=[];
    preBooked.forEach(preTXN=>{
        if(debugFlagPreBook) console.log("0290 compile.js sendBalance preBook "+JSON.stringify(preTXN));           
        gResponse[D_PreBook].push(preTXN);
    })

    // 20230111 tax subject identifier in partner.taxID
    //let partnerIDs=balance[D_SteuerID];
    //gResponse[D_SteuerID]=partnerIDs;


    let bReport = balance[D_Report];
    gResponse[D_Report]=JSON.parse(JSON.stringify(bReport));


    // R1 add SYNTHETIC account structures to the copy of D_Report
    let gReport = gResponse[D_Report];
    let index=0;
    for(let xbrl in gReport) {
        var element=gReport[xbrl];
        element.account = Account.openAccount(Account.makeAccount(element.de_DE,element.xbrl,element.de_DE,index,""+(9900+index)),0n);
        if(debugFlagReport) console.log("0292 compile.js sendBalance #"+index+" ACCOUNT "+JSON.stringify(element));           
        index++;
    }

    var iTaxPaid=0n;
    var iSoldSecurityLoss=0n;
                
    // ADD bAccounts' saldi to gReport
    for (let name in bAccounts)   {
        if(name && name.length>=COLMIN) {
            var account=bAccounts[name];
            if(account && account.xbrl && account.xbrl.length>COLMIN) {
                var axbrl = account.xbrl;
                account.yearEnd=""+Account.bigSaldo(account); // GH20221028

                

                // GH20221028
                if(axbrl.startsWith(bReport.xbrlRegular.xbrl)) {  // clear income
                    if(debugFlagReport) console.log("compile.js sendBalance REGULAR:"+axbrl);
                    account.next="0";
                }
                else if(axbrl.startsWith(bReport.xbrlPaidTax.xbrl)) { // move tax paid
                    iTaxPaid += BigInt(account.yearEnd);
                    if(debugFlagReport) console.log("compile.js sendBalance Tax Paid="+iTaxPaid);
                    account.next="0";
                }
                else if(axbrl.startsWith(bReport.xbrlSecLoss.xbrl)) { // move sold-security losses
                    iSoldSecurityLoss += BigInt(account.yearEnd);
                    if(debugFlagReport) console.log("compile.js sendBalance Sold-Security Loss="+iSoldSecurityLoss);
                    account.next="0";
                    // GH 20230910 OPEN : kill partner capital 
                }
                else account.next=account.yearEnd;




                // search, find and update corresponding SYNTHETIC report account
                for(let rxbrl in gReport) {
                    var element=gReport[rxbrl];
                    var collect=element.account;
                    if(collect && axbrl.startsWith(element.xbrl)) {
                        
                        element.account = Account.add(collect,""+Account.bigSaldo(account));

                        element.account.init = ""+(BigInt(element.account.init)+BigInt(account.init)); 
                        element.account.next = ""+(BigInt(element.account.next)+BigInt(account.next)); 
                    }
                }
            }
        }
    }
    distribute(iTaxPaid,partners,'tax');




    try { 
        // find common VAVA account GH202112222 and distribute current-year changes to partners
        var all_cs=null;
        var big_cyloss=0n;
        
        var assets = balance[D_Schema].assets;
        for(var lossCol=J_ACCT;lossCol<assets;lossCol++) {
            if( arrXBRL[lossCol] && arrXBRL[lossCol].startsWith(X_ASS_RECEIV) && arrXBRL[lossCol].includes(X_JOINTLOSS)) { // GH20230910
                all_cs=gNames[lossCol]; // Kontoname gemeinschaftl Verluste aus Verkaeufen von Aktien
                //all_iSale=lossCol;      // SpaltenNr in der Matrix für gemeinschaftl Verluste aus Verkaeufen von Aktien
            }
        }

        try {
            // distribute share-sales losses to partners
            if(all_cs) {
                //  distribute current-year VAVA changes to partners
                let vava = balance[D_Balance][all_cs];
                if(vava) {
                    
                    if(debugFlagEquity) console.log("0294 compile.js sendBalance Sold-Security ("+all_cs+") Loss="+JSON.stringify(vava));

                    big_cyloss = Account.bigChange(vava)

                    if(debugFlagReport) {
                        console.log("VAVA INIT   "+vava.init);
                        console.log("VAVA CREDIT "+vava.credit);
                        console.log("VAVA DEBIT  "+vava.debit);
                        console.log("VAVA CHANGE "+big_cyloss);
                    }
                    
                } else if(debugFlagReport) console.log("0295 compile.js sendBalance CYLOSS  NO VAVA"); 
            }
        } catch(eDist) { console.log("0291 "+eDist.toString())}

        var p_cyLoss = distribute(big_cyloss,partners,'cyLoss');
        if(debugFlagReport) console.log("0296 compile.js sendBalance CYLOSS  G"+p_cyLoss[0]+" E"+p_cyLoss[1]+" A"+p_cyLoss[2]+" K"+p_cyLoss[3]+" T"+p_cyLoss[4]+" L"+p_cyLoss[5]); 
        
    } catch(eLoss) { console.log("0293 "+eLoss.toString())}




    //   transfer overview to report 
    if(debugFlagReport) console.log("0298 compile.js sendBalance overview"+JSON.stringify(gReport));
    let aAssets = gReport.xbrlAssets.account;
    let aEqliab = gReport.xbrlEqLiab.account;
    let aEqlreg = gReport.xbrlRegular.account;
    let aRegFin = gReport.xbrlRegFin.account;
    let aRegOTC = gReport.xbrlRegOTC.account;

    let aEqlinc = gReport.xbrlIncome.account; // should be empty at this stage


    if(debugFlagReport) {
        console.log("0362 compile.js sendBalance ASSETS = "+JSON.stringify(aAssets));           
        console.log("0364 compile.js sendBalance EQLIAB = "+JSON.stringify(aEqliab));           
        console.log("0366 compile.js sendBalance EQLREG = "+JSON.stringify(aEqlreg));           
        console.log("0368 compile.js sendBalance REGOTC = "+JSON.stringify(aRegOTC));           
        console.log("0370 compile.js sendBalance REGFIN = "+JSON.stringify(aRegFin));           
        console.log("0372 compile.js sendBalance EQLINC = "+JSON.stringify(aEqlinc));         
     }

    // started addition with aEqlinc to preserve account name
    let aEqlsum=Account.add(aEqlreg,""+Account.bigChange(aEqliab));
    aEqlinc=Account.add(aEqlinc,""+Account.bigChange(aEqlsum));

    if(debugFlagReport) {
       console.log("0374 compile.js sendBalance ASSETS = "+JSON.stringify(aAssets));           
       console.log("0376 compile.js sendBalance EQLIAB = "+JSON.stringify(aEqliab));           
       console.log("0378 compile.js sendBalance EQLREG = "+JSON.stringify(aEqlreg));           
       console.log("0380 compile.js sendBalance REGOTC = "+JSON.stringify(aRegOTC));           
       console.log("0382 compile.js sendBalance REGFIN = "+JSON.stringify(aRegFin));           
       console.log("0384 compile.js sendBalance EQLINC = "+JSON.stringify(aEqlinc));         
    }
        
    // set the yearEnd component in each gReport account
    for(let rxbrl in gReport) {
        var element = gReport[rxbrl];
        var account = element.account;
        account.yearEnd=""+Account.bigChange(account);
        account.next = "0";

        if(debugFlagReport) console.log("compile.js sendBalance send1 REPORT("+element.de_DE+") "+JSON.stringify(element.account));
    }


 
    let netIncome = Account.bigSaldo(aEqlreg);
    distribute(netIncome,partners,'income');
    // GH20220206


    let netIncomeFin = Account.bigSaldo(aRegFin);
    distribute(netIncomeFin,partners,'netIncomeFin');
    // GH20220206


    let netIncomeOTC = Account.bigSaldo(aRegOTC);
    distribute(netIncomeOTC,partners,'netIncomeOTC');
    // GH20220206




    
    // GH20220206 MODIFY K2xx accounts 
    // GH20230120 MODIFY RExx accounts 
    // substract KEST
    for (let id in partners) {
        var p=partners[id];

        // varCap is the name of the variable account 'K2xx'
        if(p && p.varCap) { 
            // consolidate K2 variable capital
            var varcap=bAccounts[p.varCap];
            varcap.income=p.income;
            varcap.netIncomeOTC=p.netIncomeOTC;
            varcap.netIncomeFin=p.netIncomeFin;
            varcap.yearEnd=""+Account.bigSaldo(varcap);

            // GH 20221028 substract paid tax
            let iYearEnd =  varcap.yearEnd ? BigInt(varcap.yearEnd) : 0n;
            let iIncome  = varcap.income ? BigInt(varcap.income) : 0n;
            let iTaxPaid = p.tax ? BigInt(p.tax) : 0n;
            let iSecLoss = p.cyLoss ? BigInt(p.cyLoss) : 0n;
            varcap.next =   ""+(iYearEnd + iIncome - iTaxPaid -iSecLoss); 

            // 20221029 detailed partner account info
            p.init = varcap.init;
            p.credit = varcap.credit;
            p.debit = varcap.debit;
            p.yearEnd = varcap.yearEnd;
            p.close =  ""+(iYearEnd + iIncome);
            p.cyLoss = ""+iSecLoss; 
            p.next=varcap.next;

            varcap.tax = ""+(iTaxPaid); // 20230218
            varcap.cyLoss = p.cyLoss; // GH20261110

            if(debugFlagEquity) console.log('compile sendBalance  '+JSON.stringify(p) + "\n ==>> MODIFY K2xx "+JSON.stringify(varcap));

            if(p.resCap) {
                // consolidate RE capital reserve
                var rescap=bAccounts[p.resCap]; // index with name
                if(debugFlagEquity) console.dir("compile sendBalance partner "+p.name+ " CapitalReserve("+p.resCap+")="+JSON.stringify(rescap));

                rescap.income="";
                rescap.netIncomeOTC="";
                rescap.netIncomeFin="";    
                rescap.yearEnd=""+Account.bigSaldo(rescap);

                
                /* Buchungen auf RE.. zählen als Entnahme oder Einlage GH20230202
                */
            }
                        
    }  else console.dir('compile sendBalance NO CAPITAL ACCOUNTS FOR PARTNER #'+p);


        if(debugFlagEquity) console.log('compile sendBalance  '+JSON.stringify(p) + "\n ==>> MODIFY K2xx  RExx"+JSON.stringify(varcap));
    }




    // build gResponse[D_Balance]==gross from bAccounts:normal Accounts
    // update yearEnd result with saldo for each account
    // clear CapTax accounts
    for (let name in bAccounts)   {
        // add yearEnd saldo value
        if(name && name.length>=COLMIN) {
            var account=bAccounts[name];
            if(account && account.xbrl && account.xbrl.length>COLMIN) {
                account.yearEnd=""+Account.bigSaldo(account);
                
                gross[name]=account; 
                if(debugFlagEquity) console.log("compile.js sendBalance2 ACCOUNT "+JSON.stringify(account));           
            }
        }
    }

    

    // GH20221028     
    // ADD bAccounts' next to gReport.next
    // this will overwrite the income accounts, as all other accounts.next are already set
    for (let name in bAccounts)   {
        if(name && name.length>=COLMIN) {
            var account=bAccounts[name];
            if(account && account.xbrl && account.xbrl.length>COLMIN
                // && account.xbrl.startsWith(xbrlEqLiab) // GH20221028
                 ) { 
                var axbrl = account.xbrl;

                for(let rxbrl in gReport) {
                    var element=gReport[rxbrl];
                    var collect=element.account;
                    if(collect && axbrl.startsWith(element.xbrl)) {
                        element.account.next = ""+(BigInt(element.account.next)+BigInt(account.next)); 
                    }
                }
            }
        }
    }


    // reverse or nor GH20221107
     Object.keys(bHistory).map((hash,i) => {txns[i] = bHistory[hash]});
    // GH20261223 this is not bloat , but it clogs the session object
    // needed by Status.js to display the txns in reverse order
    
    
    // transfer all fixed assets
    gResponse[D_FixAss] = balance[D_FixAss];

    // transfer schema information
    gResponse[D_Schema] = balance[D_Schema];


    // compensating closing statement
    try {
        var iMoneyIndex=0;

        let year = balance[D_Schema].reportYear;

        let gAccounts = gResponse[D_Balance];
        let gReport = gResponse[D_Report]

        if(gReport.xbrlRegular.account.yearEnd) {
            var closeIncome = { 'credit':{}, 'debit':{}  };
            closeIncome['date']='31.12.'+year;
            closeIncome['sender']='System';
            closeIncome['refAcct']=de_DE['GainLoss'];
            closeIncome['reason']=de_DE['Closing'];
            closeIncome['refCode']=de_DE['NextYear'];

            let yearEnd = gReport.xbrlRegular.account.yearEnd;
            if(debugFlagReport) console.log("sendBalance CLOSING income "+yearEnd);

            var aNum=0;
            for(let name in gAccounts) {
                if(gAccounts[name]) {
                    // if(debugFlagReport) console.dir("sendBalance UPDATE CLOSING OTC "+JSON.stringify(gAccounts[name]));
                    let acc = gAccounts[name];
                    let xbrl = acc.xbrl;
                    let iCents=0n;
                    if(xbrl.includes("netIncome.regular")) {
                        let aic = BigInt(acc.yearEnd);
                        if(aic<0n) {
                            iCents = -1n * aic;
                            closeIncome.debit[name]=""+iCents;
                        } else {
                            iCents = aic;
                            closeIncome.credit[name]=""+iCents;
                        }
                        iMoneyIndex=acc.index; 
                        let iMoneyNumber=acc.number; 
                        if(debugFlagReport) console.log("sendBalance CLOSING OTC "+iMoneyIndex+":"+iMoneyNumber);
                    }
                }
                aNum++;
            }

            if(partners) for (let i in partners) { 
                let p=partners[i];
                let iCents=0n;
                try {
                    let varcap=gAccounts[p.varCap];                   
                    if(varcap) {
                        // if(debugFlagReport) console.dir("sendBalance UPDATE CLOSING VAR "+JSON.stringify(p)+"Partner("+i+") "+JSON.stringify(varcap)); 
                        let name = varcap.name;
                        let aci = BigInt(varcap.income);
                        if(aci<0n) {
                            iCents=-1n * aci;
                            closeIncome.credit[name]=""+iCents;
                        }
                        else {
                            iCents=aci;
                            closeIncome.debit[name]=""+iCents;
                        }
                        iMoneyIndex=p.iVar; 
                        if(debugFlagReport) console.log("sendBalance CLOSING VAR "+iMoneyIndex);
                    }
                } catch(err) { console.dir("compile.js sendBalance UPDATE CLOSING  VARCAP ERROR: "+err); }
            }

            if(debugFlagReport) console.log("sendBalance "+yearEnd+" CLOSING "+JSON.stringify(Object.keys(closeIncome.credit))+"  "+JSON.stringify(Object.keys(closeIncome.debit)));

            gReport.xbrlIncome.closing = JSON.stringify(closeIncome);
            if(debugFlagReport) console.log("1900 compile.js sendBalance UPDATE gReport.xbrlIncome.closing="+gReport.xbrlIncome.closing);

        } else console.log("compile.js sendBalance UPDATE CLOSING: NO gReport.xbrlRegular.account.yearEnd");
    } catch(err) { console.dir("compile.js sendBalance UPDATE CLOSING ERROR: "+err); }

    






    // transfer txn pattern information
    gResponse[D_Muster]  = balance[D_Muster];
    gResponse[D_Adressen]= balance[D_Adressen];
    
    // transfer page header footer information
    var page = makePage(balance); // side-effect
    if(debugFlagReport) console.log("compile.js sendBalance PAGE "+JSON.stringify(page));
    gResponse[D_Page] = page;

    return gResponse;
}


function distribute(iMoney,bPartner,target) {      
    
    var check=0n;
    // can only serve six partners

    var shares=[ 0n, 0n, 0n, 0n, 0n, 0n ];
    var cents =[ 0n, 0n, 0n, 0n, 0n, 0n ];
    var sign=1n;
    if(debugFlagTax) console.log('0130 Sender.distribute('+iMoney+') CALL WITH MONEY');
    if(iMoney<0n) { iMoney = -iMoney; sign=-1n; }
    if(debugFlagTax) console.log('0132 Sender.distribute('+iMoney+' * '+sign+') ABSOLUTE VALUE ');
//return null;



    if(bPartner) { 

        var pNum=0;
        for (var n in bPartner) {
            var p=bPartner[n];
            if(p) pNum++;
        }
        // pNum = #partners

        // init with raw share
        let index1=0;
        for (var n in bPartner) {
            var p=bPartner[n];
            if(p) {
                let iShare = 0n;
                if(BigInt(p.denom)>0n) iShare = (iMoney * BigInt(p.gain)) / BigInt(p.denom);
                shares[index1]=iShare;
                cents[index1]=0n;
                if(debugFlagTax) console.log('0134 Sender.distribute #'+n+'='+index1+': '+sign+'*'+iShare+' to '+ p.varCap+ " with "+p.gain+"/"+p.denom);
                index1++;
            }
        }

      

        // skip one-man show
        if(bPartner.length<2) {
            if(debugFlagTax) console.log('0136 Sender.distributeMoney('+iMoney+') as "+target+": PRE-LOOP NO PARTNERS IN BALANCE'); 
            shares[0]=iMoney;
        }
        else while(check<iMoney){
            
            if(debugFlagTax) console.log("\n");

            // init minimum correction
            let min=cents[0];


            // calculate error
            check=0n;
            for(var q=0;q<shares.length;q++) {
                check = check + shares[q] + cents[q];
                if(debugFlagTax) console.log("0138 distribute  as "+target+":  "+q+"="+shares[q]+"+"+cents[q])
            }
            let err = iMoney-check;

            if(err>0) {
                // find cents' minimum
                let mIndex=0;
                for(var q in cents) {
                    if(cents[q]<min) {
                        min=cents[q];
                        mIndex=q;
                    }
                }


                // increment cents' miminum
                cents[mIndex]=min+1n;                
                if(debugFlagTax) console.log("0140 (min="+min+"   err="+err+") \n0140cents["+mIndex+"]="+cents[mIndex]+" G"+shares[0]+" E"+shares[1]+" A"+shares[2]+" K"+shares[3]+" T"+shares[5]);
                

            }
            /* compensate over-correction
            if(err<0) {
                let m=cents.length;
                while(m>0 && cents[m-1]>min) m--;
                cents[m]=cents[m]-1;
            }
            */


            // redo error calculation
            // OR leave the loop
        }


        // consolidate shares+cents
        for(var q in cents) {
            
                shares[q] = shares[q] + cents[q];
            
        }


        // transfer shares
        var index=0;
        for (let id in bPartner) {
            var p=bPartner[id];
            if(p) {
                p[target]= ""+shares[index];

                if(debugFlagTax) console.log('0142 distributeMoney('+shares[index]+') as '+target+':  to '+JSON.stringify(p)+"["+target+"]");

                index++;

            }
        }

    } else console.error('0133 Sender.distributeMoney('+JSON.stringify(iMoney)+')  as '+target+':  NO PARTNERS IN BALANCE');

    
    if(debugFlagTax && shares && shares.length>1) console.log('0144 Sender.distributeMoney  as '+target+':  RESULT '+iMoney + " G"+shares[0]+" E"+shares[1]+" A"+shares[2]+" K"+shares[3]+" T"+shares[4]+" L"+shares[5]);
    if(debugFlagTax && cents && cents.length>1)   console.log('0146 Sender.distributeMoney  as '+target+':  CENTS '+iMoney + " G"+cents[0]+"  E"+cents[1] +" A"+ cents[2]+" K"+ cents[3]+" T"+ cents[4]+" L"+ cents[5]);
    return shares; // shares.map((s,i)=>(s+cents[i]));
}


function makePage(balance) {

    var page = {};

    if(balance) {
        if(balance[D_Schema]) {
            const gSchema  = balance[D_Schema];

            let author=gSchema.author;
            let residence=gSchema.residence;
            let iban=gSchema.iban;
            let register=gSchema.register;
            let taxnumber=gSchema.taxnumber;
            let reportYear=gSchema.reportYear;
            let client=gSchema.client;


            page['header'] = de_DE['reportYear'] + HTMLSPACE + (""+reportYear); // de_DE:
            page['client'] = client;
            page['register'] = register+HTMLSPACE+taxnumber;
            page['reference'] = iban+HTMLSPACE+reportYear;
            page['author'] = author+HTMLSPACE+residence;
            page['footer'] = iban+HTMLSPACE+residence;

            for(let key in de_DE) {
                page[key]=  de_DE[key];  
                if(debugFlag>1) console.log("compile makePage de_DE "+key+" -> "+de_DE[key]);
            }

            balance[D_Page] = page;
            // side-effect AND return value

            if(debugFlag>1) console.log("compile makePage "+JSON.stringify(Object.keys(page)));

        } else console.error("compile makePage:  NO schema");
    } else console.error("compile makePage: NO balance");

    return page;
}




export function formatTXN(session,reqBody) {

    var bookingForm=null;
    
    console.log("0066 compile.js formatTXN("+session.id+") book "+JSON.stringify(reqBody));

    if(Object.keys(reqBody).length>2) {
        if(debugFlag) console.log("compile.js ENTER formatTXN("+session.id+") book "+JSON.stringify(reqBody));

        var jFlag  = reqBody.flag; if(!jFlag) jFlag=0;
        var jDate  = reqBody.date;
        var jSender= reqBody.sender;
        var jAcct  = reqBody.refAcct;
        var jSVWZ  = reqBody.reason;
        var jSVWZ2 = reqBody.refCode;
        var jCredit= reqBody.credit;
        var jDebit = reqBody.debit;


        let sessionId=session.id;
        
        if(session) {
            if(debugFlag) console.dir("compile.js formatTXN("+sessionId+") book "+JSON.stringify(reqBody));


            try {
                // GH202601 for a new sheet in a new main.json there will be NO session.generated
                // so must compile existing session and try the result
                session.generated = Compiler.compile(session);

            } catch(e) { console.err("1539 compile.js formatTXN() Compiler.compile() error: "+e); }

            var balance = session.generated;
            
            if(balance && balance[D_Schema]) {

                let year = balance[D_Schema].reportYear;
        
                if(isSameFY(year) || jFlag) {

                    if(debugFlag>0) console.log("compile.js formatTXN() "+JSON.stringify(jCredit)+"/ "+JSON.stringify(jDebit));


                    var total = balance[D_Schema].total;
                    var aLen = parseInt(balance[D_Schema].assets);

                    bookingForm = (CSEP.repeat(total)).split(CSEP);

                    bookingForm[0]= 1-jFlag;
                    bookingForm[1]=jDate;
                    bookingForm[2]=jSender;
                    bookingForm[3]=jAcct;
                    bookingForm[4]=jSVWZ;
                    bookingForm[5]=jSVWZ2;
                    
                    // jCredit,jDebit { index:45, value:66266262 }

                    for(let money in jCredit) {
                        var i=jCredit[money].index;
                        bookingForm[i] = jCredit[money].value;
                    }

                    for(let money in jDebit) {
                        var i=jDebit[money].index;
                        bookingForm[i] = jDebit[money].value;
                    }
                } else { console.dir("0073 compile.js formatTXN() rejects other fiscal year:"+year);
                    return null;
                }
            } else console.dir("0071 compile.js formatTXN("+sessionId+") no BALANCE table ");

        } else console.dir("0069 compile.js formatTXN("+sessionId+") no SESSION ");
        // receiver will append this to sheetCells
    } else console.dir("0067 compile.js formatTXN() no TXN ");

    if(debugFlag) {
        console.log("0068 formatTXN returns "+(bookingForm ? bookingForm.join(';'): "null"));
    }

    return bookingForm;

}



export function getYear() {  return currentYear; }
// GH2026 UPDATE module.exports['getYear']=getYear;


