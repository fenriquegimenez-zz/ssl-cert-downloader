import fs from 'node:fs';
import * as sslCert from 'get-ssl-certificate';
import quincena from './helpers/quincena.js';

export interface SslCertificate {
  valid_to: string;
  pemEncoded: string;
}

export const getCert = (listOfURLs: string[], folder: string): string => {
  try {
    listOfURLs.map(url => {
      sslCert
        .get(url)
        .then((cert) => {
          if (cert) {
            const hoy = new Date()
            const vencimientoCrt = new Date(cert.valid_to)
            console.log(
              `Vencimiento ${url.replace(".com.py", "")}: `,
              vencimientoCrt
            )
            // Verifica si quedan 15 días o menos para el
            // vencimiento del certificado
            if (vencimientoCrt.valueOf() - hoy.valueOf() <= quincena) {
              fs.writeFileSync(`${folder}/${url}.pem`, cert.pemEncoded)
              console.log("Certificados actualizados")
            } else {
              console.log("Todavía falta!")
            }
          }
        })
        .catch((error: any) => {
          if (error) {
            console.log("Cert not found: ", error.message)
          }
        })
    })
    return "Cert created succesfully"
  } catch (error) {
    return "There was an error"
  }
}
