import fs from "fs";
import filepath from "#func/namefile.js";

export default async function kisahnabi({remoteJid, sock, text, msg}) {
    try {
        const isiTeks = text.replace('.kisahnabi', '').trim().toLowerCase(); 
        if (!isiTeks) return await sock.sendMessage(remoteJid, { text: "Ketik nama nabi! contoh: .kisahnabi adam" });
        const rawData = fs.readFileSync(filepath('./database/islamic_dataset.json'), 'utf-8');
        const dataJson = JSON.parse(rawData);

        const data_nabi = dataJson.prophet_story[isiTeks];

        if (!data_nabi) {
            return await sock.sendMessage(remoteJid, { text: `Data nabi "${isiTeks}" tidak ditemukan.` });
        }

        const format = `✨ *Kisah ${data_nabi.nama}* ✨\n\n` +
            `📍 *Tempat Lahir:* ${data_nabi.tempat_lahir}\n` +
            `⏳ *Usia:* ${data_nabi.usia}\n` +
            `🛡️ *Mukjizat:* ${data_nabi.mukjizat}\n\n` +
            `📖 *Kisah:* \n${data_nabi.kisah_lengkap}`;

        await sock.sendMessage(remoteJid, { text: format }, { quoted: msg });

    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan sistem saat memuat data.' });
    }
}