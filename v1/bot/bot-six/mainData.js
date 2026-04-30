import img2hd from 'my-shared/function/img2/img2hd.js';
import down from 'my-shared/function/download/down.js';
import downimg from 'my-shared/function/download/downimg.js';
import view from 'my-shared/function/other/view.js';
import member from 'my-shared/function/group/member.js';
import polling from 'my-shared/function/group/polling.js';
import hidetag from 'my-shared/function/group/hidetsg.js';
import tagall from 'my-shared/function/group/tagall.js';
import listadmin from 'my-shared/function/group/listadmin.js';
import linkgc from 'my-shared/function/group/linkgc.js';
import time from 'my-shared/function/group/time.js';
import name_desc from 'my-shared/function/group/name_desc.js';
import pp from 'my-shared/function/group/pp.js';
import teks2img from 'my-shared/function/img2/text2img.js';
import teks2stiker from 'my-shared/function/teks2/teks2stiker.js';
import imgmaker from 'my-shared/function/ai/imgmaker.js';
import chatai from 'my-shared/function/ai/chatai.js';
import audiomake from 'my-shared/function/other/audiomaker.js';
import stikerms from 'my-shared/function/_ms/stiker_ms.js';
import cekms from 'my-shared/function/_ms/cek_ms.js';
import stikerpp from 'my-shared/function/other/stikerpp.js';
import img2stiker from 'my-shared/function/img2/img2stiker.js';
import vid2stiker from 'my-shared/function/other/vid2stiker.js';
import menuf from 'my-shared/function/menu.js';
import kisahnabi from 'my-shared/function/islamic/kisahnabi.js';
import asmaulhusna from 'my-shared/function/islamic/asmaulhusna.js';
import bacaansholat from 'my-shared/function/islamic/bacaansolat.js';
import doaharian from 'my-shared/function/islamic/doaharian.js';
import quotesislami from 'my-shared/function/islamic/quotesislami.js';
import niatsholat from 'my-shared/function/islamic/niatsholat.js';
import ayatkursi from 'my-shared/function/islamic/ayatkursi.js';
import alquran from 'my-shared/function/islamic/alquran.js';
import audiosurah from 'my-shared/function/islamic/audiosurah.js';
import jadwalsholat from 'my-shared/function/islamic/jadwalsholat.js';
import img_ms from 'my-shared/function/_ms/img_ms.js';
import vid_ms from 'my-shared/function/_ms/vid_ms.js';
import tp_ms from 'my-shared/function/pay/tp.js';
import puls_ms from 'my-shared/function/pay/puls.js';
import vcr_ms from 'my-shared/function/pay/vcr.js';
import carimsk from 'my-shared/function/music/carimsk.js';
import carilirik from 'my-shared/function/music/carilirik.js';
import carianime from 'my-shared/function/anime/carianime.js';
import chatanime from 'my-shared/function/anime/chatanime.js';
import infoanime from 'my-shared/function/anime/infoanime.js';
import game from 'my-shared/function/_ms/game_ms.js';
import list from 'my-shared/function/_ms/listms.js';
import admin from 'my-shared/function/admin.js';

const mainData = [
    { command: ".menu", function: menuf },
    { command: ".grup", function: list },
    { command: ".makepolling", function: polling },
    { command: ".view", function: view },
    { command: ".tagall", function: tagall },
    { command: ".hidetag", function: hidetag },
    { command: ".visibeltag", function: tagall },
    { command: ".member", function: member },
    { command: ".listadmin", function: listadmin },
    { command: ".linkgc", function: linkgc },
    { command: ".time", function: time },
    { command: ".ppgc", function: pp },
    { command: ".descgc", function: name_desc },
    { command: ".namegc", function: name_desc },

    { command: ".admin", function: list },
    { command: ".mute", function: admin },
    { command: ".setwelcome", function: admin },
    { command: ".setleave", function: admin },
    { command: ".nolinkall", function: admin },
    { command: ".nolinkgc", function: admin },
    { command: ".nolinkch", function: admin },
    { command: ".nolinktiktok", function: admin },
    { command: ".nolinkfb", function: admin },
    { command: ".nolinktwitter", function: admin },
    { command: ".nolinkig", function: admin },
    { command: ".nolinktg", function: admin },
    { command: ".nolinkdc", function: admin },
    { command: ".nolinkytvid", function: admin },
    { command: ".nolinkytch", function: admin },
    { command: ".nolinksosmed", function: admin },
    { command: ".notoxic", function: admin },
    { command: ".nospam", function: admin },
    { command: ".setppgroup", function: admin },
    { command: ".delppgroup", function: admin },
    { command: ".setnamegroup", function: admin },
    { command: ".setdescgrpup", function: admin },
    { command: ".editinfo", function: admin },
    { command: ".add", function: admin },
    { command: ".kick", function: admin },
    { command: ".createadmin", function: admin },
    { command: ".cabutadmin", function: admin },
]

export default mainData;