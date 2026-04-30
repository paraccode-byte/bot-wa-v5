import fs from 'fs';
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
function filepath(location) {
    return path.join(__dirname, location);
}

export default async function list({ remoteJid, sock, text, msg }) {
    const command = text.toLowerCase();
    const menuMap = {
        '.grup': 0,
        '.admin': 1,
    };

    try {
        if (menuMap[command]) {
            const fileindex = menuMap[command];
            const teks = fs.readFileSync(filepath('../menu.txt'), 'utf-8');
            const matches = teks.match(/┏『[\s\S]*?┗━━━━━━━━━━━━━━━━⊱/g);
            await sock.sendMessage(remoteJid, { text: matches[fileindex] }, { quoted: msg });
        }
    } catch (err) {
        console.error('Gagal membaca file:', err.message);
        await sock.sendMessage(remoteJid, { text: "terjadi kesalah server" }, { quoted: msg });
    }
}