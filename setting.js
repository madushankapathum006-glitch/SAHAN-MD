//=============================================================================
//
//   ███████╗  █████╗  ██╗  ██╗  █████╗  ███╗   ██╗         ███╗   ███╗ ██████╗ 
//   ██╔════╝ ██╔══██╗ ██║  ██║ ██╔══██╗ ████╗  ██║         ████╗ ████║ ██╔══██╗
//   ███████╗ ███████║ ███████║ ███████║ ██╔██╗ ██║         ██╔████╔██║ ██║  ██║
//   ╚════██║ ██╔══██║ ██╔══██║ ██╔══██║ ██║╚██╗██║         ██║╚██╔╝██║ ██║  ██║
//   ███████║ ██║  ██║ ██║  ██║ ██║  ██║ ██║ ╚████║         ██║ ╚═╝ ██║ ██████╔╝
//   ╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═══╝         ╚═╝     ╚═╝ ╚═════╝ 
//                      ──
//   © SAHAN-MD OFC 2026 | MADE BY SAHAN DISSANAYAKA ❤️‍🔥 | ALL RIGHTS RESERVED!
//
//=============================================================================



/* ═══════════════════════════════════════════════════════════════════
   SAHAN-MD V3 — setting.js 🔐
   ─────────────────────────────────────────────────────────────────────────
   පහල තියෙන **value 2ක් විතරයි** මාරු කරන්න ඕන.

     SESSION_ID  → pair site එකෙන් number එක pair කරාම ඔයාගේ WhatsApp
                   inbox එකට message එකක් එනවා: `SAHANSID1:...` (mega හෝ base64).
                   ඒක මෙතන paste කරන්න.
     BOT_NUMBER  → මේ deploy එක කාගේ number එකද (94774527220 වගේ).
   ═══════════════════════════════════════════════════════════════════ */
const config = require('./lib/config');

module.exports = config.buildProxy({
  SESSION_ID: process.env.SESSION_ID || 'SAHANSID1:vcd2JRBIO/+P8YECWkuzG+4naeaxgdEYAwg/abtsed/b8YDTXNdtfgUbwAPk1fZk+4y1BHj7tn7przEczlE82U54taTjjbJuO6djS0pDZ+BBtVRQCGrIPpxT+YFRUf2FZOaX4wiasvwhEiz6rezT4Q==', /SAHANSID1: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/ මේ පොඩි ඉරි කෑලි දෙක ඇතුලේ Value දාන්න
  BOT_NUMBER: '94774527220', /94778934209/ මේ පොඩි ඉරි කෑලි දෙක ඇතුලේ Value දාන්න
  CHAMA_API_KEY: '' // මේ පොඩි ඉරි කෑලි දෙක ඇතුලේ Value දාන්න. Moviepro වගේ Use කරනවනම් api.chamindu.site එකට ගිහින් Account එකක් හදාගෙන API_KEY එක මෙතෙන්ට දාගන්න
});
