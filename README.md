# The Sports Transceiver

*Vibe-coded with Claude.*

A crème Art Deco table radio for live sport. Toggle it on, then turn the big Bakelite knob on the right (or drag across the dial). Like a set whose tuning is a touch worn, the knob drags slightly as it passes a station and, let go close to one, settles onto it. The needle sweeps the tobacco-sunburst dial, a little static plays between stations, and when the set locks on a station the flag of its country rolls into view on a little tumbler at the right of the readout, which keeps one size: the station's name and up to three lines about it. A 1960s earbud hangs under the set, its twisted-pair wire coiled in a neat oval. Each band has its own faceplate in the dial window: long wave, medium wave, AM, short wave and FM. The bands follow territory, the way they once served real listeners: long wave for Europe and North Africa, medium wave for the Americas outside the United States, AM for US sports stations, short wave for far-off lands in Africa, Asia and Oceania, and FM for college and public radio. Press a band button beside the knob (long, medium and short wave on top, then AM and FM under a little Art Deco spacer) and the faceplate drops away as the next one rises, like a cash register. Station names are printed above and below the scale. A signal meter sits under the name plate between chrome Art Deco speed lines. Off, it rests grey at zero; on, it glows like a honey lamp and its needle rides the signal: long wave runs strongest, just short of the red, FM is strong, medium wave mid-scale, AM a little lower and short wave thin and fading. Each faceplate has its own glow, brightest on long wave. Under the band buttons, the three-position Optics switch picks Mobile, Tablet or E-ink (black and white, nothing slides). Tablet draws the same set larger, sized to fill a 10.2-inch iPad, and grows it on a phone too. The set picks one from the screen and remembers your choice. On a tablet held sideways, the Receiving log sits to the right of the radio.

The set collects sports stations only. Lift the tan tweed hatch marked Add a frequency, paste a stream link and press Transmit (Close the hatch shuts it again); the set checks the free [Radio Browser](https://www.radio-browser.info/) directory, and a station that the directory lists without any sport keeps off the log.

The Receiving log is the one from The Aether Ear: tap a station to tune to it, press and hold (or right-click) to remove it from that device's log, Restore removed stations to bring them back, and Copy log rows to paste the log into a sheet.

## Built-in stations

Each was heard playing in a browser on 22 December 2026. Medium-wave and AM stations sit at their real frequency; the rest sit on the band for their region.

| Station | Country | Band | Genre |
|---|---|---|---|
| Radio Romanista | Rome, Italy | LW | AS Roma football talk |
| Radio Kiss Kiss Napoli | Naples, Italy | LW | Official radio of SSC Napoli |
| Radio Marte | Naples, Italy | LW | Napoli football talk, news and music |
| Radio Parsifal | Pescara, Abruzzo, Italy | LW | Local pop radio near Teramo (not sport) |
| ERA Sport | Greece | LW | Public sports radio |
| Radio Marca | Spain | LW | Sports talk, football |
| Radiožurnál Sport | Prague, Czechia | LW 270 | Český rozhlas all-sports station |
| Rádio Gaúcha | Brazil | MW 600 | Football (Grêmio and Inter) and news |
| Rádio Itatiaia | Brazil | MW 610 | Football, sports and news |
| Radio Rivadavia | Argentina | MW | Football (La Oral Deportiva) and news |
| 630 CHED Edmonton | Canada | MW 630 | Sports talk, news, Oilers hockey |
| La 1030 AM | Mexico | MW 1030 | Sports and music |
| Blu Radio Bogotá | Colombia | MW | Talk and sports |
| ESPN 1000 Chicago | United States | AM 1000 | Sports talk, Chicago teams |
| ABC Cricket | Australia | SW | Live cricket commentary |
| Radio Côte d’Ivoire | Côte d’Ivoire | SW | National radio, news and sports |
| Asempa FM | Ghana | SW | Sports, news and talk in Akan |
| Sport Nation | New Zealand | SW | Cricket and sports talk |
| Eagle 7 Sports Radio | Nigeria | SW | Sports talk and music |
| AIR News 24x7 | India | SW | News with sports and cricket |
| City FM Bamenda | Cameroon | SW | News, sports and talk |
| Radio Jambo | Kenya | SW | Sports, news and talk in Swahili |
| East Africa Radio | Tanzania | SW | Football and sports talk in Swahili |

The AM faceplate is for North American sports stations on their real AM frequencies: WOW 590 Omaha, ABC Deportes 660 Monterrey, ESPN LA 710, ESPN 1000 Chicago and Sports 1440 Edmonton.

The FM faceplate holds US college and public radio: KCSN 88.5 Cal State Northridge, WNYU 89.1 New York University, LAist 89.3, KCRW 89.9 Santa Monica College, WKCR 89.9 Columbia, WVBR 93.5 Cornell, KSFS San Francisco State, WHRB 95.3 Harvard, WREK 91.1 Georgia Tech, KGOU 106.3 University of Oklahoma, Radio K University of Minnesota and KCSB 91.9 UC Santa Barbara. Stations sit at their real frequencies where those fit the 88 to 92 dial; the others take an open slot, and the readout still shows their real frequency. These are the one exception to sports only.

Stations belong to their broadcasters. The set only points your browser at each station's own public stream; nothing is relayed or recorded. A station whose own terms bar outside players or links to its stream is left off the log, and so is any station from a US-sanctioned country, any state broadcaster of such a country, and any station with a record of hate speech, antisemitism or on-air bullying, and the set keeps it off even if an older saved log holds it. Streams can move or close; edit the `SEED` list in `index.html` to change them.

## Set it up

**Without Google:** open `index.html` in a browser. Stations you add are kept in that browser only.

**With a Google Sheet as the log (about five minutes, on a computer):**

1. Make a new Google Sheet to be your station log.
2. In that sheet, open Extensions > Apps Script.
3. Replace the contents of `Code.gs` with this project's `Code.gs`.
4. Add an HTML file named `Index` and paste in this project's `index.html`.
5. Choose Deploy > New deployment > Web app. Set Execute as: Me, and Who has access: Only myself. Deploy, then allow the script to use your sheet when Google asks.
6. Open the web app link on your phone or tablet. On an iPhone or iPad, use Share > Add to Home Screen.

The script writes the column headings itself: Name, Stream URL, Band, Dial kHz, Discovered, Notes, Country, Genre, Country code.

## Good to know

- Streams must be `https://`. Browsers block `http://` audio on a secure page.
- On iPhone and iPad, use the side buttons for volume.
- Flags are your device's own flag emoji. Most phones, tablets and Macs show them; Windows shows the two-letter country code instead.
- HLS streams (`.m3u8`) play natively on Apple devices and newer Chrome; other browsers fetch the free hls.js player once.

## Licence

MIT, © 2026 Cosmopolite.
