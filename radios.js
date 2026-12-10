const radios = [
  {
    id: 'g90', name: 'Xiegu G90', type: 'HF TRANSCEIVER', brand: 'XIEGU', model: 'G90',
    summary: 'HF field setup, antenna tuning, and memory channels.', layout: 'hf',
    source: 'https://xiegu.eu/downloads/',
    controls: [
      ['Main tuning dial', 'Changes the operating frequency in VFO mode. Select a suitable tuning step for the mode.'],
      ['BAND / MODE keys', 'Change the amateur band and operating mode. Check the display before transmitting.'],
      ['TUNE key', 'Controls the internal antenna tuner. A long press starts a tuning cycle on typical firmware.'],
      ['Power / volume', 'Turns the radio on or off and adjusts speaker volume.']
    ],
    programming: [
      ['Set up a VFO', 'Select VFO, choose the band and mode, then tune to the target frequency. Check whether the selected VFO is A or B.'],
      ['Store a memory', 'Use MW to select a memory slot and confirm the write. On firmware with a shared MW/MC key, check the on-screen prompt before confirming so you avoid clearing a slot.'],
      ['Recall and check', 'Switch to memory mode, recall the slot, and confirm the frequency and mode. Check split and transmit power separately before keying.']
    ],
    tips: [
      ['Check the antenna first', 'Connect the antenna or dummy load before transmitting. Tune on a frequency where you can transmit and give the tuner time to finish.'],
      ['Start with low power', 'Check SWR and supply voltage under load. A tuner match does not indicate how efficiently the antenna radiates.']
    ]
  },
  {
    id: 'dm32', name: 'Baofeng DM32', type: 'DIGITAL HANDHELD', brand: 'BAOFENG', model: 'DM-32UV',
    summary: 'Custom firmware reference for P25 and NXDN conventional channels.', layout: 'handheld',
    source: 'https://github.com/donttellmeimcute/DM32-nxdn-p25', sourceLabel: 'Firmware documentation',
    note: 'For DM32-nxdn-p25 firmware. Menu names and enabled modes vary by release and build profile.',
    controls: [
      ['Power / volume knob', 'Powers the handheld and sets listening volume.'],
      ['PTT', 'Hold to transmit on the selected channel, then release to listen.'],
      ['OK / navigation keys', 'Use the arrows to move through menus and OK to select. Use the back key to return.'],
      ['Numeric keypad', 'Enter a VFO frequency or a numeric setting when its editor is open.']
    ],
    programming: [
      ['Prepare the VFO', 'Choose the active VFO, enter the receive frequency, and set the transmit frequency for a repeater where applicable. For a conventional channel, select P25 Phase 1 or the matching NXDN48 / NXDN96 mode and leave trunking off.'],
      ['Set the digital parameters', 'In Quick Menu, use Code for the P25 NAC or NXDN RAN and TG for the talkgroup. Use the parameters published for that channel. Keep a listening-only channel set to RX Only.'],
      ['Save and verify', 'Quick Menu edits are temporary until saved. Use Save Channel (Guardar canal in Spanish) to keep the changes. Recall the saved memory and verify mode, RX/TX frequencies, NAC or RAN, and talkgroup.']
    ],
    tips: [
      ['Keep a matching codeplug backup', 'Before leaving, save a codeplug backup and the editor ZIP from the same firmware release. The editor can run on a local server in Chrome or Edge with the two-pin programming cable.'],
      ['Check digital receive audio', 'On builds with the setting, use Settings → Sound → Digital RX level → Auto level to even out digital voice volume.']
    ]
  },
  {
    id: 'uvpro', name: 'BTECH UV-PRO', type: 'ANALOG HANDHELD', brand: 'BTECH', model: 'UV-PRO',
    summary: 'Analog simplex and repeater setup with front-panel checks.', layout: 'handheld',
    source: 'https://baofengtech.com/product/uv-pro/',
    controls: [
      ['Power / volume knob', 'Powers the radio and sets listening volume.'],
      ['PTT', 'Hold to transmit and release to listen. Check which side is active first.'],
      ['Menu / navigation keys', 'Open settings, move between options and confirm edits on the screen.'],
      ['Numeric keypad', 'Enter frequencies in VFO mode. Shortcut behavior depends on firmware.']
    ],
    programming: [
      ['Set the active VFO', 'Select the operating side and enter the receive frequency. Match the channel step and wide or narrow FM setting to your channel plan.'],
      ['Set up the transmit side', 'For simplex, use the same receive and transmit frequency. For a repeater, enter the shift or transmit frequency and the required transmit CTCSS or DCS. Enable a receive tone only if the channel plan calls for it.'],
      ['Save and recall', 'Use the on-radio channel save option if offered by your firmware. Choose a free memory and recall it to verify the settings. Preload channels before leaving if your firmware requires the companion app for a setting.']
    ],
    tips: [
      ['Check the selected side', 'When monitoring two channels, confirm which side will transmit before pressing PTT.'],
      ['Prepare Bluetooth tools at home', 'If you rely on the companion app, install it, pair the radio and test channel editing with internet access disabled before departure.']
    ]
  },
  {
    id: 'ic2730', name: 'Icom IC-2730', type: 'DUAL-BAND MOBILE', brand: 'ICOM', model: 'IC-2730',
    summary: 'Dual-receiver operation, repeater offsets, and memory writes.', layout: 'dual',
    source: 'https://www.icomjapan.com/support/manual/',
    controls: [
      ['Left DIAL', 'Adjusts the left frequency or memory selection.'],
      ['Right DIAL', 'Adjusts the right frequency or memory selection.'],
      ['MAIN / BAND controls', 'Select which side is MAIN for transmission. Band selection operates on the chosen side.'],
      ['V/M and MW controls', 'V/M switches between VFO and memory. MW accesses memory writing.']
    ],
    programming: [
      ['Choose the operating side', 'Set the desired side as MAIN, press V/M for VFO mode, and tune the repeater output frequency using that side’s DIAL.'],
      ['Configure the repeater', 'Set DUP+ or DUP− and the offset. Use the repeater tone setting and select TONE when only a transmit encode tone is needed. Use simplex mode for a shared RX/TX frequency.'],
      ['Write the memory', 'Open MW, choose an unused memory with the DIAL, and confirm the write as prompted. Switch to memory mode and verify the recalled frequency, duplex direction and tone.']
    ],
    tips: [
      ['Check MAIN before transmitting', 'Both sides can receive. The MAIN indicator identifies the transmit side.'],
      ['Set squelch per side', 'Set each squelch just above the noise threshold when practical so weak stations can still open it.']
    ]
  },
  {
    id: 'db25', name: 'Radioddity DB25', type: 'COMPACT MOBILE', brand: 'RADIODDITY', model: 'DB25',
    summary: 'Compact mobile setup and analog channel checklist.', layout: 'mobile',
    source: 'https://www.radioddity.com/pages/radioddity-download',
    note: 'This page assumes Radioddity DB25 analog FM. Check the model label. DB25-D and DB25-G have different menus and capabilities.',
    controls: [
      ['Main rotary control', 'Use the control and display prompts to adjust the selected item. Check whether the active screen is volume, VFO, or memory.'],
      ['Function keys', 'Select the active line, change operating mode, or open settings as indicated on the display.'],
      ['Microphone PTT', 'Hold to transmit on the active channel. Release to listen.'],
      ['Microphone keypad', 'Use for frequency or channel entry where the matching microphone and firmware support it.']
    ],
    programming: [
      ['Check model and select VFO', 'Confirm the exact model on the chassis label. On the analog DB25, select the active line and enter the receive frequency in VFO mode.'],
      ['Set channel parameters', 'For simplex, use identical RX and TX frequencies. For a repeater, set offset magnitude and direction or an explicit TX frequency, then set the required transmit tone and bandwidth.'],
      ['Store and verify', 'Use the memory save option for your revision if available. Read back the channel and verify the active line, frequency, shift and tone. If the radio requires programming software, preload memories before leaving.']
    ],
    tips: [
      ['Verify the power installation', 'Use the supply and fuse specified for your exact model. Check the connector and antenna feedline before operating.'],
      ['Bring a configuration backup', 'Keep the matching programming software, cable and a known-good channel file handy for your revision.']
    ]
  }
];
