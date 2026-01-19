// import { GlobalWorkerOptions } from 'pdfjs-dist';
// GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@2.14.305/build/pdf.worker.min.js';


export async function extractDataFromPdf(file: { uri: string }): Promise<any> {

  return {}
  //     const response = await fetch(file.uri);
  // const arrayBuffer = await response.arrayBuffer();

  //   // Load the PDF document
  // const pdf = await getDocument({ data: arrayBuffer }).promise;

  //  let textContent = '';
  // // Extract text from all pages
  // for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
  //   const page = await pdf.getPage(pageNum);
  //   const text = await page.getTextContent();
  //   text.items.forEach((item: any) => {
  //     textContent += item.str + '\n'; // preserve newlines
  //   });
  // }

  //   // GSTIN extraction
  // const gstinMatch = textContent.match(/\b\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b/);
  // const gstin = gstinMatch ? gstinMatch[0] : '';

  // // GST State Codes map
  // const gstStateCodes: { [key: string]: string } = {
  //   "01": "Jammu & Kashmir",
  //   "02": "Himachal Pradesh",
  //   "03": "Punjab",
  //   "04": "Chandigarh",
  //   "05": "Uttarakhand",
  //   "06": "Haryana",
  //   "07": "Delhi",
  //   "08": "Rajasthan",
  //   "09": "Uttar Pradesh",
  //   "10": "Bihar",
  //   "11": "Sikkim",
  //   "12": "Arunachal Pradesh",
  //   "13": "Nagaland",
  //   "14": "Manipur",
  //   "15": "Mizoram",
  //   "16": "Tripura",
  //   "17": "Meghalaya",
  //   "18": "Assam",
  //   "19": "West Bengal",
  //   "20": "Jharkhand",
  //   "21": "Odisha",
  //   "22": "Chhattisgarh",
  //   "23": "Madhya Pradesh",
  //   "24": "Gujarat",
  //   "25": "Daman and Diu",
  //   "26": "Dadra and Nagar Haveli",
  //   "27": "Maharashtra",
  //   "28": "Andhra Pradesh",
  //   "29": "Karnataka",
  //   "30": "Goa",
  //   "31": "Lakshadweep",
  //   "32": "Kerala",
  //   "33": "Tamil Nadu",
  //   "34": "Puducherry",
  //   "35": "Andaman and Nicobar Islands",
  //   "36": "Telangana",
  //   "37": "Andhra Pradesh",
  // };
  // // Extract state code from GSTIN
  // let state = '';
  // if (gstin) {
  //   const code = gstin.substring(0, 2);
  //   state = gstStateCodes[code] || code;
  // }

  
  // // ARN extraction
  // const arnMatch = textContent.match(/ARN\s+([A-Z0-9]+)/i);
  // const arn = arnMatch ? arnMatch[1] : '';

  //  // ARN Date extraction
  // const arnDateMatch = textContent.match(/Date\s+of\s+ARN\s+(\d{2}\/\d{2}\/\d{4})/i);
  // const filingDate = arnDateMatch ? arnDateMatch[1] : '';

  //  // Year extraction
  // const yearMatch = textContent.match(/Year\s+(\d{4}-\d{2}|\d{4}-\d{4})/i);
  // const year = yearMatch ? yearMatch[1] : '';

  //  // Period/Month extraction
  // const periodMatch = textContent.match(/Period\s*([\s\S]*?)(?=GSTIN|Year|Form|$)/i);
  // let month = '';
  // if (periodMatch && periodMatch[1]) {
  //   let cleaned = periodMatch[1]
  //     .replace(/[\r\n]+/g, ' ')
  //     .replace(/\s*-\s*/g, '-')
  //     .trim();
  //   cleaned = cleaned.replace(/[^A-Za-z-]/g, '');
  //   const parts = cleaned.split('-').filter(Boolean);
  //   if (parts.length >= 2) {
  //     month = `${parts[0]}-${parts[1]}`;
  //   } else if (parts.length === 1) {
  //     month = parts[0];
  //   }
  // }

  // // Extract totals from Table 3.1
  // function extractTotalTaxable(tableText: string) {
  //   const breakdown: { [key: string]: number } = { a: 0, b: 0, c: 0, d: 0, e: 0 };
  //   let currentRow: string | null = null;
  //   let gotFirstNumber = false;

  //   const tokens = tableText.split(/\s+/);
  //   for (const token of tokens) {
  //     if (!token) continue;
  //     if (/^\(?a\)?$/i.test(token)) { currentRow = 'a'; gotFirstNumber = false; continue; }
  //     if (/^\(?b\)?$/i.test(token)) { currentRow = 'b'; gotFirstNumber = false; continue; }
  //     if (/^\(?c\)?$/i.test(token)) { currentRow = 'c'; gotFirstNumber = false; continue; }
  //     if (/^\(?d\)?$/i.test(token)) { currentRow = 'd'; gotFirstNumber = false; continue; }
  //     if (/^\(?e\)?$/i.test(token)) { currentRow = 'e'; gotFirstNumber = false; continue; }
  //     if (currentRow && !gotFirstNumber) {
  //       if (/^(?:\d{1,3}(?:,\d{3})*|\d+)\.\d{2}$/.test(token)) {
  //         breakdown[currentRow] = parseFloat(token.replace(/,/g, ''));
  //         gotFirstNumber = true;
  //       }
  //     }
  //   }
  //   const total = Object.values(breakdown).reduce((a, b) => a + b, 0);
  //   return { total, breakdown };
  // }

  //  let totalTaxable = '';
  // let breakdown: { [key: string]: number } = { a: 0, b: 0, c: 0, d: 0, e: 0 };

  //  // Search for Table 3.1 section and extract totals
  // const tableMatch = textContent.match(/3\.1[\s\S]*?(?=3\.2|$)/i);
  // if (tableMatch) {
  //   const tableText = tableMatch[0];
  //   const result = extractTotalTaxable(tableText);
  //   totalTaxable = result.total.toString();
  //   breakdown = result.breakdown;
  // }

  //   return {
  //   gstin,
  //   operatingState: state,
  //   year,
  //   month,
  //   arn,
  //   filingDate,
  //   totalTaxableValue: totalTaxable,
  //   taxableBreakdown: breakdown,
  // };
}