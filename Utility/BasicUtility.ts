import { testConfig } from "../Env/Env";
import cryptoJs from 'crypto-js';

export class webutilities{
    private secretKey : string;
    
    constructor(){
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
    }
        else {
            throw new Error('Please provide the secret key');
        }
    }

    public encryptData(data: string){
        const encrypteddata = cryptoJs.AES.encrypt(data , this.secretKey).toString();
        console.log(encrypteddata);
    }
    public decryptData(data: string){
        const decrypteddata = cryptoJs.AES.decrypt(data , this.secretKey).toString(cryptoJs.enc.Utf8);
        return decrypteddata;
    }
}