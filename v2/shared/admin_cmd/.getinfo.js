export default async function getinfo_admin({remoteJid, sock, text, msg}) {
    try {
        const link = text.replace('.getinfo', '').trim();
        if (!link) return await sock.sendMessage(remoteJid, { text: 'masukan link!' })
        const match = link.match(/chat\.whatsapp\.com\/([a-zA-Z0-9]{20,26})/);
        const code = match ? match[1] : null;
        if (!code) {
            throw new Error("Link invite tidak valid!");
        }
        const grupinfo = await sock.groupGetInviteInfo(code);
        const format = `*--- Informasi Grup Ditemukan ---*\n\n` +
            `JID Grup  : ${grupinfo.id}\n` +
            `Nama      : ${grupinfo.subject}\n` +
            `Pembuat   : ${grupinfo.owner}\n` +
            `Deskripsi : ${grupinfo.desc}`
        await sock.sendMessage(remoteJid, {
            text: format
        }, { quoted: msg })
        await sock.sendMessage(remoteJid, {
            text: grupinfo.id
        }, { quoted: msg })
    } catch (error) {
        console.error(error)
        await sock.sendMessage(remoteJid, {
            text: 'Nomor bot tidak ada dalam group'
        }, { quoted: msg })
    }
}