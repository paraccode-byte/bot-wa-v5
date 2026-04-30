import fs from "fs";
import filepath from "#func/namefile.js";
import { view, LinkModel } from '#func/mongodb.js';

export default async function nolink({ remoteJid, sock, text, msg, fullCommand, args, grupIndex }) {
    const command = fullCommand.replace('.nolink', '');
    const on_of = args[1]?.toLowerCase();
    const res = await view(); 
    const searchIndex = grupIndex.toString();
    const groupData = res.get(searchIndex);
    if (!groupData) return await sock.sendMessage(remoteJid, { text: `Grup tidak terdaftar di database.` });

    if (groupData[command]) {
        try {
            if (!on_of || (on_of !== 'on' && on_of !== 'off')) {
                return await sock.sendMessage(remoteJid, {
                    text: `Format salah! Gunakan: .nolink${command} on/off`
                }, { quoted: msg });
            }

            const currentCondition = groupData[command].condition;
            
            if (currentCondition !== on_of) {
                groupData[command].condition = on_of;
                
                await LinkModel.updateOne(
                    { _id: "69e4fbeb08aee865fdd15d98" },
                    { $set: { [`data.${searchIndex}.${command}.condition`]: on_of } }
                );
                
                return await sock.sendMessage(remoteJid, {
                     text: `Pengaturan *${command}* telah diubah menjadi *${on_of}* ✅.`
                });
            } else {
                return await sock.sendMessage(remoteJid, {
                    text: `Pengaturan *${command}* memang sudah *${on_of}* 👍.`
                });
            }
        } catch (err) {
            console.error(err);
        }
    } else {
        return await sock.sendMessage(remoteJid, { text: `Command *${command}* tidak ditemukan.` });
    }
}