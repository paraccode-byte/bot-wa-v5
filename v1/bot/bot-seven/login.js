import { makeWASocket, useMultiFileAuthState, DisconnectReason, pino, promptSync, fetchLatestBaileysVersion } from 'my-shared/function/dependensi.js';
const prompt = promptSync({ sigint: true });

async function start_bot(sessionId, targetNumber) {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        auth: state,
        version,
        printQRInTerminal: false,
        logger: pino({ level: 'silent' }),
        browser: ["Ubuntu", "Chrome", "20.0.04"]
    });

    if (!sock.authState.creds.registered) {
        if (!targetNumber) {
            console.error("❌ Gagal: Nomor telepon diperlukan untuk pairing!");
            return;
        }
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(targetNumber);
                console.log(`\n======================================`);
                console.log(` SESI         : ${sessionId}`);
                console.log(` TARGET NOMOR : ${targetNumber}`);
                console.log(` KODE PAIRING : ${code}`);
                console.log(`======================================\n`);
            } catch (error) {
                console.error("❌ Gagal meminta kode pairing:", error.message);
            }
        }, 5000);
    }

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'close') {
            const statusCode = lastDisconnect?.error?.output?.statusCode;
            const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
            console.log(`[${sessionId}] Koneksi terputus (Status: ${statusCode}). Reconnect: ${shouldReconnect}`);
            if (shouldReconnect) {
                start_bot(sessionId, targetNumber);
            } else {
                console.log("❌ Sesi berakhir. Silakan hapus folder auth dan scan ulang.");
            }
        }
        else if (connection === 'open') {
            console.log(`✅ [${sessionId}] Bot Terhubung ke WhatsApp!`);
        }
    });
}

async function login() {
    try {
        const data = prompt('Silahkan isi data: ');
        const [name, number] = data.split('|');
        if (!name || !number) return console.log(`format salah! yang anda isi:\nnama: ${name}\nnumber: ${number}`);
        const nomor = number.replace(/\D/g, "");
        await start_bot(name.trim(), nomor.trim());
        console.log(`berhasil di tangkap\nnama: ${name}\nnomor: ${nomor}`)
    } catch (error){
        console.error(error);
    }
}

login();
