import fs from 'fs';
import csv from 'csv-parser';
interface BabyNameRecord {
    Name: string,
    Sex: string
}
export async function parseCSV(filePath: string): Promise<BabyNameRecord[]> {
    return new Promise((resolve, reject) => {
        const results: BabyNameRecord[] = [];
        fs.createReadStream(filePath)
        .pipe(csv())
        .on("data",(data)=>{
            results.push({Name:data.Name, Sex:data.Sex});
        })
        .on("end",()=>resolve(results))
        .on("error",(error)=>reject(error));
    });
}
