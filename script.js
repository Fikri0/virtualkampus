(function(){
    var script = {
 "definitions": [{
 "viewerArea": "this.MainViewer",
 "buttonCardboardView": "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "buttonToggleHotspots": "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "gyroscopeVerticalDraggingEnabled": true,
 "touchControlMode": "drag_rotation",
 "id": "MainViewerPanoramaPlayer",
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true,
 "buttonToggleGyroscope": "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "mouseControlMode": "drag_acceleration"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD47CA_EFE3_EC5A_41D3_A7774A92E6B6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFB7C5_EFE3_EC4E_41E2_A52EDF50BD29",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCF7CB_EFE3_EC5A_41E6_71C335C578EB",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 173.73,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0C16E03_F187_C767_41E7_3BE2916676E9",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "items": [
  {
   "media": "this.panorama_730DE196_795A_3333_41DD_463039028651",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC837C1_EFE3_EC46_41D6_0DC86554E6BB, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC8D7C2_EFE3_EC4A_41E7_C008FF2D914E, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC8E7C2_EFE3_EC4A_41D7_D3093AB55AA6, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF57C2_EFE3_EC4A_41CF_DB474A3D2E0B, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true, -1, this.effect_FEC877C1_EFE3_EC46_41DA_865A1ED01357, 'showEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC827C2_EFE3_EC4A_41DD_00400BF2600C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC8C7C2_EFE3_EC4A_41E2_51D34AAACE41, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC8B7C2_EFE3_EC4A_41E9_6302EF8C8A8B, 'hideEffect', false)",
   "camera": "this.panorama_730DE196_795A_3333_41DD_463039028651_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECF07C2_EFE3_EC4A_41ED_FC82F7CDB9A6, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC877C4_EFE3_EC4E_41A6_F3D7B41199F9, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC837C4_EFE3_EC4E_41EC_230B17FFD95A, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC8C7C4_EFE3_EC4E_41B5_E459AB3A08D3, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true, -1, this.effect_FECF67C2_EFE3_EC4A_41D5_F592358F5755, 'showEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC857C2_EFE3_EC48_41CF_5101AD6E9F18, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC807C4_EFE3_EC4E_41C3_F6B40BEE1E8B, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC827C4_EFE3_EC4E_41E4_E39992F6576A, 'hideEffect', false)",
   "camera": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC8B7C4_EFE3_EC4E_41DD_8FA205F16716, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECF47C4_EFE3_EC4E_41E7_29AF495BB613, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECF07C4_EFE3_EC4E_41E1_696B08C9CCEE, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF27C4_EFE3_EC4E_41E1_6C6F6F88BEE3, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC887C4_EFE3_EC4E_41C1_F3EA59BD9F8C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FEC8A7C4_EFE3_EC4E_41D8_DEC918F76A5E, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECF67C4_EFE3_EC4E_41E2_6132EE61A5A5, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF37C4_EFE3_EC4E_41D3_DDA4A164EE2C, 'hideEffect', false)",
   "camera": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECF97C5_EFE3_EC4E_41AD_438C2E45CD3F, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE57C5_EFE3_EC4E_41E6_2F074EEC0B53, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECE07C5_EFE3_EC4E_41C7_4F6B2C3C13ED, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECED7C5_EFE3_EC4E_41EB_27B5B6E38BE4, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECFC7C5_EFE3_EC4E_41E4_C1CA69B32479, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FECFB7C5_EFE3_EC4E_41E2_A52EDF50BD29, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECE67C5_EFE3_EC4E_41DA_EE769117FA8E, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECE37C5_EFE3_EC4E_41A3_35D853105567, 'hideEffect', false)",
   "camera": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECE87C5_EFE3_EC4E_41E7_4BB98A2371EF, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECF27C7_EFE3_EC4A_41C5_DDE22B6A1B87, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECFC7C7_EFE3_EC4A_41C2_AC5D2F49105E, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF87C7_EFE3_EC4A_41E1_ABD50F2880B4, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECEE7C5_EFE3_EC4E_41D7_AFD29D5B1D6F, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FECF37C7_EFE3_EC4A_41D8_2809B4EF3336, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECFD7C7_EFE3_EC4A_41B5_87F70CD35030, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECFE7C7_EFE3_EC4A_41E3_CE690166CC2D, 'hideEffect', false)",
   "camera": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECE57C7_EFE3_EC4A_41DF_839991FC6264, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE37C7_EFE3_EC4A_41EA_B67240B5F760, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECEC7C7_EFE3_EC4A_41E3_0B0FCB117141, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECEE7C8_EFE3_EC47_41E4_B39595C35122, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECFA7C7_EFE3_EC4A_41C5_4E2C9C517E44, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE67C7_EFE3_EC4A_41D5_E2CB0BCA72E7, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECED7C7_EFE3_EC4A_41C4_2D004D8D2857, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECEF7C7_EFE3_EC4A_41E6_26F5741A4B48, 'hideEffect', false)",
   "camera": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD47C8_EFE3_EC47_41E6_1D266B4D4B35, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD17C8_EFE3_EC47_41E7_4A6BEFD33311, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECD27C8_EFE3_EC47_41E6_32A4E8155C7B, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD97C8_EFE3_EC47_41AC_8C18F56EAC28, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECEA7C8_EFE3_EC47_41E3_F1C64972A0AC, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD77C8_EFE3_EC47_41E4_7B6FBA32EFC5, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECD07C8_EFE3_EC47_41D4_2B353C89471E, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECDF7C8_EFE3_EC47_41CA_1EABD002AACA, 'hideEffect', false)",
   "camera": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC57C8_EFE3_EC47_41BE_D84942E7AD2E, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECEE7CA_EFE3_EC5A_41DB_4876643494E4, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECEB7CA_EFE3_EC5A_41DB_DE394F9892AB, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD77CA_EFE3_EC5A_41CD_58E9A7E5DF67, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECDA7C8_EFE3_EC47_41E1_00D785C49512, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECEF7CA_EFE3_EC5A_41E3_3CCDA313D683, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECE87CA_EFE3_EC5A_41E5_3F2B89713721, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD47CA_EFE3_EC5A_41D3_A7774A92E6B6, 'hideEffect', false)",
   "camera": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD37CA_EFE3_EC5A_41D8_1C736CBA3929, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECDF7CA_EFE3_EC5A_41EA_122DD8CEC79B, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECD97CB_EFE3_EC5A_41C6_1EA4167B83D5, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECC47CB_EFE3_EC5A_41BD_44C65694AE70, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD07CA_EFE3_EC5A_41E0_513B7BACF3A2, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD27CA_EFE3_EC5A_41DB_B85C03989169, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECDE7CB_EFE3_EC5A_417A_0D184A6EFF08, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD87CB_EFE3_EC5A_41D7_7484C1FB54EE, 'hideEffect', false)",
   "camera": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC17CB_EFE3_EC5A_41AB_8A7C51F8097D, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCD7CB_EFE3_EC5A_41E8_3A100AC2F945, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC87CB_EFE3_EC5A_41E5_E172E41D9ECA, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC357CB_EFE3_EC5A_4191_0F54B7826D70, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC67CB_EFE3_EC5A_41E3_DFFEB8C64D17, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECC07CB_EFE3_EC5A_41E5_DB147D9A43FB, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECCF7CB_EFE3_EC5A_41E6_71C335C578EB, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECCB7CB_EFE3_EC5A_41E5_CC6FA31505A4, 'hideEffect', false)",
   "camera": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC337CD_EFE3_EC5E_41CC_2C73E44072C5, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECC57CD_EFE3_EC5E_41D5_E3848E4DAF40, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC77CE_EFE3_EC5A_41E5_85B9564DB6FB, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECC37CE_EFE3_EC5A_41E2_76E36AD46288, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC317CB_EFE3_EC5A_41E6_C436288E6AF7, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECDA7CD_EFE3_EC5E_41E7_D02AA26CB555, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC47CE_EFE3_EC5A_41D8_B574660FF64C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FECC17CE_EFE3_EC5A_41D6_517EE1B7D8E7, 'showEffect', false)",
   "camera": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECCC7CE_EFE3_EC5A_41DA_28F4DB1D9189, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCB7CE_EFE3_EC5A_41CF_F8A3035AF8FA, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC377CE_EFE3_EC5A_41DE_AD87AE86D79A, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC337CE_EFE3_EC5A_41D7_227D988CADC6, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECCD7CE_EFE3_EC5A_41D9_4EB64B7FC4FE, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCF7CE_EFE3_EC5A_41DB_489F36BD4743, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC357CE_EFE3_EC5A_41EA_BC4D0DD9A39C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FEC367CE_EFE3_EC5A_41DE_58604B734AAB, 'showEffect', false)",
   "camera": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC3E7CE_EFE3_EC5A_41E6_DAC58D78A261, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC387CE_EFE3_EC5A_41E5_8B11D1B23D55, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC247D0_EFE3_EC46_41E8_7BEA776AE1E2, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC207D0_EFE3_EC46_41E1_3DB6A09260FD, 'hideEffect', false)",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC3F7CE_EFE3_EC5A_41DE_8475A1E8DE14, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC397CE_EFE3_EC5A_41CC_85D25DE94920, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC3A7CE_EFE3_EC5A_41E7_4264FF9E66DC, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FEC277D0_EFE3_EC46_41D6_6640F72CFAA7, 'showEffect', false)",
   "camera": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 0); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC2C7D0_EFE3_EC46_41E3_6267532A3302, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FEC297D0_EFE3_EC46_41EB_2F060489F5BE, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC327D0_EFE3_EC46_41BB_2CD06814E483, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC3F7D0_EFE3_EC46_41C1_295F0D85430C, 'hideEffect', false)",
   "camera": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC2E7D0_EFE3_EC46_41DC_245CC485653A, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC307D0_EFE3_EC46_41E5_9ADFA3A82EA6, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC3C7D0_EFE3_EC46_41D5_80A704F090B2, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC3E7D0_EFE3_EC46_41B9_9B7818F62CD8, 'hideEffect', false); this.trigger('tourEnded')",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC367CE_EFE3_EC5A_41DE_58604B734AAB",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF27C7_EFE3_EC4A_41C5_DDE22B6A1B87",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF47C4_EFE3_EC4E_41E7_29AF495BB613",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC2C7D0_EFE3_EC46_41E3_6267532A3302",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD07CA_EFE3_EC5A_41E0_513B7BACF3A2",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD37CA_EFE3_EC5A_41D8_1C736CBA3929",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCB7CE_EFE3_EC5A_41CF_F8A3035AF8FA",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD17C8_EFE3_EC47_41E7_4A6BEFD33311",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3E7D0_EFE3_EC46_41B9_9B7818F62CD8",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3C7D0_EFE3_EC46_41D5_80A704F090B2",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8B7C2_EFE3_EC4A_41E9_6302EF8C8A8B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "viewerArea": "this.MainViewer",
 "id": "MainViewerMapPlayer",
 "class": "MapPlayer",
 "movementMode": "constrained"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF87C7_EFE3_EC4A_41E1_ABD50F2880B4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC297D0_EFE3_EC46_41EB_2F060489F5BE",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": 159.85,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 1.35,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_76843F65_798E_8771_41BB_82610C86C03A",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
    "width": 415,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -13.01
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC357CE_EFE3_EC5A_41EA_BC4D0DD9A39C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8C7C4_EFE3_EC4E_41B5_E459AB3A08D3",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -92.39,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E3C3B05F_F187_DB9F_41E5_3C5A2D34B4FF",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC337CD_EFE3_EC5E_41CC_2C73E44072C5",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": -31.31,
   "yaw": 167.2,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
 "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg",
 "label": "IMG_20260414_121636_00_082",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
  "this.overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182"
 ]
},
{
 "id": "ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_0.png",
   "width": 7446,
   "class": "ImageResourceLevel",
   "height": 18366
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_1.png",
   "width": 6642,
   "class": "ImageResourceLevel",
   "height": 16384
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_2.png",
   "width": 3321,
   "class": "ImageResourceLevel",
   "height": 8192
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_3.png",
   "width": 1660,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_4.png",
   "width": 830,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
   "width": 415,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_6.png",
   "width": 207,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ]
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": -113.93,
   "yaw": -11.67,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "backwardYaw": 175.14,
   "yaw": 167.75,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644",
 "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg",
 "label": "Jalan Masuk 6",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_6820DD75_7966_F3F6_41CA_314629390F58",
  "this.overlay_6B75F511_7966_330E_41C1_69FB2EAB4368"
 ]
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -86.07,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 10.31,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 614
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 28.47
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECDE7CB_EFE3_EC5A_417A_0D184A6EFF08",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC317CB_EFE3_EC5A_41E6_C436288E6AF7",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 156.66,
  "class": "PanoramaCameraPosition",
  "pitch": -9.07
 },
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -149.47,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC837C4_EFE3_EC4E_41EC_230B17FFD95A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCF7CE_EFE3_EC5A_41DB_489F36BD4743",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3F7D0_EFE3_EC46_41C1_295F0D85430C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 138.95,
   "yaw": -73.87,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  }
 ],
 "audios": [
  "this.audio_697E5691_798A_79D1_41A1_2D79992CAD7C"
 ],
 "hfov": 360,
 "label": "Dekanat",
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
 "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_E596E34A_F01D_A45A_41A2_4E3A37F366FB",
  "this.overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
  "this.overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
  "this.overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
  "this.overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
  "this.overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
  "this.overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
  "this.overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
  "this.overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
  "this.overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
  "this.overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
  "this.overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
  "this.overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
  "this.overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
  "this.overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
  "this.overlay_6AB40376_7966_37F2_41BB_91B69025F530",
  "this.overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
  "this.popup_74647F32_798A_88D3_41B8_340BE1EA3095",
  "this.popup_77272795_798A_87D1_41DC_5158A2CBB751",
  "this.popup_762D2A32_798B_88D3_41D5_560043672137",
  "this.popup_76355946_798B_88B2_41DD_AFBF91D1320D",
  "this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
  "this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
  "this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
  "this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
  "this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
  "this.popup_76843F65_798E_8771_41BB_82610C86C03A",
  "this.overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB",
  "this.overlay_FC970083_EFE5_64CA_41EB_0B75F6C33554",
  "this.popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB",
  "this.overlay_FCE1CC1A_EFE3_E3FA_41C0_AA862B7306A7",
  "this.overlay_FCBEAF66_EFE2_9C4A_41E5_F5E1E32859AF",
  "this.overlay_FC3FCF08_EFE5_9DC6_41E9_8B69F6C70BF9",
  "this.overlay_FB2D8081_EFE6_A4C6_41EC_7B24528FE787",
  "this.overlay_FCC09307_EFE6_A5CA_4192_A8797A2D049C",
  "this.overlay_FBE86446_EFE7_EC4A_41E0_AE2F0B940342",
  "this.overlay_FD648B56_EFE7_644A_41C5_9A41B086D22F",
  "this.overlay_FBE1CAD6_EFE5_644A_41E1_2A81DEB5A36A",
  "this.overlay_FC9CEC72_EFE5_7C4A_41E5_3CCA46BC076D",
  "this.overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
  "this.overlay_E5F4907C_F01D_643E_41CC_495C74DF2233",
  "this.overlay_E4D4A8F2_F027_A44A_41EC_B45AE1895D95",
  "this.overlay_E4E4628C_F022_E4DE_41D5_6270E91A43EC",
  "this.overlay_E57B0517_F02E_ADCA_41E1_D176CBE142F8",
  "this.overlay_E4A07B5A_F02D_A47A_41DD_1440456DCEE4",
  "this.overlay_E436F5B5_F023_6CCE_41DB_C5944A4EBE5D",
  "this.overlay_E4CE8B0D_F022_A5D8_41E6_448510FC347D",
  "this.overlay_E5385977_F026_A44A_41C7_70731A630C73",
  "this.overlay_E628C8FC_F026_E43E_41E0_1A90A8BB5E4A",
  "this.overlay_E6040789_F025_ECC6_41C9_9CE4AFEF96D1"
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -70.24,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E05AAF3E_F187_C5A0_41E5_2362ABB9D3C3",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC57CD_EFE3_EC5E_41D5_E3848E4DAF40",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_0.png",
   "width": 3490,
   "class": "ImageResourceLevel",
   "height": 2909
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1707
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 853
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 426
  }
 ]
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": 171.17,
   "yaw": 23.98,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_730DE196_795A_3333_41DD_463039028651"
  },
  {
   "backwardYaw": -23.54,
   "yaw": -147.24,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "partial": false,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg"
  }
 ],
 "vfov": 180,
 "hfov": 360,
 "label": "Gerbang Parkir 2",
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
 "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg",
 "pitch": 0,
 "class": "Panorama",
 "overlays": [
  "this.overlay_69895925_7966_7316_41D9_9483552DC1C3",
  "this.overlay_699EA298_7966_313F_41C7_796941606DFB"
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -156.02,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0829D82_F187_C561_41C4_EF1C0BE33006",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE07C5_EFE3_EC4E_41C7_4F6B2C3C13ED",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -145.66,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 7.73,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_9DED682A_84F5_602D_41DB_E83E83F08020",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 853
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 11.92
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC807C4_EFE3_EC4E_41C3_F6B40BEE1E8B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFA7C7_EFE3_EC4A_41C5_4E2C9C517E44",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -175.86,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.36,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 2.16
},
{
 "id": "ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC887C4_EFE3_EC4E_41C1_F3EA59BD9F8C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": -11.67,
   "yaw": -113.93,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 6.64,
   "yaw": 156.13,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
 "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg",
 "label": "Jalan masuk 7",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
  "this.overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
  "this.overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
  "this.overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C"
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -4.86,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E38EEFF8_F187_C4A0_41CC_DCF98C6E4F80",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "class": "MapPlayListItem",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer"
  }
 ],
 "id": "playList_E17F3D44_F187_C5E0_41EB_5D3ABF51D954",
 "class": "PlayList"
},
{
 "id": "ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECDF7CA_EFE3_EC5A_41EA_122DD8CEC79B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8E7C2_EFE3_EC4A_41D7_D3093AB55AA6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -23.87,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E010CE6C_F187_C7A0_41E6_8AA00D61D1C1",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "id": "ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -11.66,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E024FEEB_F187_C4A0_41C0_32A72E1A20CA",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC877C1_EFE3_EC46_41DA_865A1ED01357",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "autoplay": true,
 "loop": true,
 "audio": {
  "oggUrl": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.ogg",
  "mp3Url": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.mp3",
  "class": "AudioResource"
 },
 "id": "audio_697E5691_798A_79D1_41A1_2D79992CAD7C",
 "class": "PanoramaAudio",
 "data": {
  "label": "Mars FKIP Unila 2026 - fkip unila"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD77C8_EFE3_EC47_41E4_7B6FBA32EFC5",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC327D0_EFE3_EC46_41BB_2CD06814E483",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -162.18,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.28,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 12.27
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE67C5_EFE3_EC4E_41DA_EE769117FA8E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEF7C7_EFE3_EC4A_41E6_26F5741A4B48",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE37C5_EFE3_EC4E_41A3_35D853105567",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD77CA_EFE3_EC5A_41CD_58E9A7E5DF67",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -137.43,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.11,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_77272795_798A_87D1_41DC_5158A2CBB751",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 1.94
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFC7C5_EFE3_EC4E_41E4_C1CA69B32479",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 87.56,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC377CE_EFE3_EC5A_41DE_AD87AE86D79A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF67C2_EFE3_EC4A_41D5_F592358F5755",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD87CB_EFE3_EC5A_41D7_7484C1FB54EE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFC7C7_EFE3_EC4A_41C2_AC5D2F49105E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCB7CB_EFE3_EC5A_41E5_CC6FA31505A4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC387CE_EFE3_EC5A_41E5_8B11D1B23D55",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -162.29,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.35,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -4.59
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -139.57,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 1.34,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_74647F32_798A_88D3_41B8_340BE1EA3095",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
    "width": 419,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -11.04
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFE7C7_EFE3_EC4A_41E3_CE690166CC2D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -172.93,
  "class": "PanoramaCameraPosition",
  "pitch": -7.19
 },
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEA7C8_EFE3_EC47_41E3_F1C64972A0AC",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC207D0_EFE3_EC46_41E1_3DB6A09260FD",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC827C2_EFE3_EC4A_41DD_00400BF2600C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF37C7_EFE3_EC4A_41D8_2809B4EF3336",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC67CB_EFE3_EC5A_41E3_DFFEB8C64D17",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE67C7_EFE3_EC4A_41D5_E2CB0BCA72E7",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEE7C5_EFE3_EC4E_41D7_AFD29D5B1D6F",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -124.89,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E3F37079_F187_DBA0_41EC_B532F1ADB547",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF07C4_EFE3_EC4E_41E1_696B08C9CCEE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE87CA_EFE3_EC5A_41E5_3F2B89713721",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC47CB_EFE3_EC5A_41BD_44C65694AE70",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "displayOriginPosition": {
  "hfov": 165,
  "stereographicFactor": 1,
  "yaw": -126.84,
  "class": "RotationalCameraDisplayPosition",
  "pitch": -90
 },
 "automaticZoomSpeed": 10,
 "displayMovements": [
  {
   "easing": "linear",
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 1000
  },
  {
   "targetPitch": 9.01,
   "targetStereographicFactor": 0,
   "easing": "cubic_in_out",
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 5000
  }
 ],
 "id": "panorama_730DE196_795A_3333_41DD_463039028651_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -126.84,
  "class": "PanoramaCameraPosition",
  "pitch": 9.01
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECED7C7_EFE3_EC4A_41C4_2D004D8D2857",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECFD7C7_EFE3_EC4A_41B5_87F70CD35030",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": -90.51,
   "yaw": 55.11,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": -6.27,
   "yaw": 168.34,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
 "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg",
 "label": "Jalan Masuk 4",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
  "this.overlay_6AE09342_797A_1713_41D3_2D641E961946"
 ]
},
{
 "fieldOfViewOverlayOutsideOpacity": 0,
 "label": "Full Maps tanpa bg",
 "id": "map_968B4330_867E_E938_41D3_3E0E0053A7B8",
 "minimumZoomFactor": 0.5,
 "thumbnailUrl": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_t.png",
 "width": 7723,
 "fieldOfViewOverlayOutsideColor": "#000000",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2356
   },
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_lq.png",
    "width": 298,
    "class": "ImageResourceLevel",
    "height": 220,
    "tags": "preload"
   }
  ]
 },
 "fieldOfViewOverlayRadiusScale": 0.3,
 "maximumZoomFactor": 1.2,
 "class": "Map",
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "initialZoomFactor": 1,
 "scaleMode": "fit_inside",
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "height": 5687,
 "overlays": [
  "this.overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
  "this.overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
  "this.overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
  "this.overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
  "this.overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
  "this.overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
  "this.overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
  "this.overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
  "this.overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
  "this.overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECDF7C8_EFE3_EC47_41CA_1EABD002AACA",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 89.49,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0D30DEA_F187_C4A0_41B4_35ACF61ED6B6",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD07C8_EFE3_EC47_41D4_2B353C89471E",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE57C5_EFE3_EC4E_41E6_2F074EEC0B53",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEC7C7_EFE3_EC4A_41E3_0B0FCB117141",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": 23.98,
   "yaw": 171.17,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  }
 ],
 "partial": false,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg"
  }
 ],
 "vfov": 180,
 "hfov": 360,
 "label": "gerbang depan fkip",
 "id": "panorama_730DE196_795A_3333_41DD_463039028651",
 "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg",
 "pitch": 0,
 "class": "Panorama",
 "overlays": [
  "this.overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
  "this.overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
  "this.overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
  "this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
  "this.popup_9DED682A_84F5_602D_41DB_E83E83F08020",
  "this.overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E"
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -104.44,
  "class": "PanoramaCameraPosition",
  "pitch": -11.57
 },
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECDA7CD_EFE3_EC5E_41E7_D02AA26CB555",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "fieldOfViewOverlayOutsideOpacity": 0,
 "label": "maps besar",
 "id": "map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
 "minimumZoomFactor": 1,
 "thumbnailUrl": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_t.png",
 "width": 11204,
 "fieldOfViewOverlayOutsideColor": "#000000",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2421
   },
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_lq.png",
    "width": 294,
    "class": "ImageResourceLevel",
    "height": 223,
    "tags": "preload"
   }
  ]
 },
 "fieldOfViewOverlayRadiusScale": 0.3,
 "maximumZoomFactor": 1.2,
 "class": "Map",
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "initialZoomFactor": 1.2,
 "scaleMode": "fit_inside",
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "height": 8477,
 "overlays": [
  "this.overlay_9DD49349_905D_2289_41C2_711505566A19",
  "this.overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
  "this.overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
  "this.overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
  "this.overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
  "this.overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
  "this.overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
  "this.overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
  "this.overlay_9C8E8AFD_9065_2389_41D9_61645182ACC6",
  "this.overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D"
 ]
},
{
 "automaticZoomSpeed": 10,
 "id": "camera_E0B47D99_F187_C560_41D5_59BE32890FDA",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -8.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 156.13,
   "yaw": 6.64,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5",
 "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg",
 "label": "Jalan Masuk 8",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
  "this.overlay_6B7F6870_7966_11F0_41C8_0219E9813E08"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECED7C5_EFE3_EC4E_41EB_27B5B6E38BE4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": -73.87,
   "yaw": 138.95,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  },
  {
   "backwardYaw": -177.08,
   "yaw": 2.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D"
  },
  {
   "backwardYaw": 167.2,
   "yaw": -31.31,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29",
 "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg",
 "label": "IMG_20260414_121112_00_078",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_E6950FD0_F022_BC46_41E1_E6C5FEA3F2FD",
  "this.overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
  "this.overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
  "this.overlay_955BD558_86DE_7862_4180_B86C82E09447"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC877C4_EFE3_EC4E_41A6_F3D7B41199F9",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -177.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0A3DDCE_F187_C4E1_41DF_6DD1A32DC178",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD47C8_EFE3_EC47_41E6_1D266B4D4B35",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -149.08,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.36,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_762D2A32_798B_88D3_41D5_560043672137",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 1.33
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 66.07,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E39E9FDE_F187_C4E0_41D6_240BB49FBF5E",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD97C8_EFE3_EC47_41AC_8C18F56EAC28",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -172.51,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.34,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -6.63
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": -93.07,
   "yaw": 155.92,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  },
  {
   "backwardYaw": -147.24,
   "yaw": -23.54,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  }
 ],
 "partial": false,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg"
  }
 ],
 "vfov": 180,
 "hfov": 360,
 "label": "Jalan Masuk 1",
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366",
 "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg",
 "pitch": 0,
 "class": "Panorama",
 "overlays": [
  "this.overlay_68329017_797E_1132_41D9_4A43DED4B69B",
  "this.overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
  "this.overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC337CE_EFE3_EC5A_41D7_227D988CADC6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC47CE_EFE3_EC5A_41D8_B574660FF64C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEE7C8_EFE3_EC47_41E4_B39595C35122",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC57C8_EFE3_EC47_41BE_D84942E7AD2E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": 175.13,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 1.46,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
    "width": 453,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -13.89
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC2E7D0_EFE3_EC46_41DC_245CC485653A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_0.png",
   "width": 1203,
   "class": "ImageResourceLevel",
   "height": 2939
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_1.png",
   "width": 838,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
   "width": 419,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_3.png",
   "width": 209,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 148.69,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E007DE94_F187_C760_419A_906D7B2DE84A",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD27C8_EFE3_EC47_41E6_32A4E8155C7B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3F7CE_EFE3_EC5A_41DE_8475A1E8DE14",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "viewerArea": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
 "class": "MapPlayer",
 "movementMode": "constrained"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEB7CA_EFE3_EC5A_41DB_DE394F9892AB",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 167.8,
  "class": "PanoramaCameraPosition",
  "pitch": -1.56
 },
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC37CE_EFE3_EC5A_41E2_76E36AD46288",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF67C4_EFE3_EC4E_41E2_6132EE61A5A5",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC87CB_EFE3_EC5A_41E5_E172E41D9ECA",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC17CE_EFE3_EC5A_41D6_517EE1B7D8E7",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC77CE_EFE3_EC5A_41E5_85B9564DB6FB",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 86.93,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E078EF8E_F187_C561_41C7_898596D1EE1A",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF57C2_EFE3_EC4A_41CF_DB474A3D2E0B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "class": "MapPlayListItem",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer"
  }
 ],
 "id": "playList_E17E9D44_F187_C5E0_4173_CD28C7245410",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3A7CE_EFE3_EC5A_41E7_4264FF9E66DC",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 156.46,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0BF5DB4_F187_C4A0_41E6_DE6D93ECF0D1",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -31.27,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8D7C2_EFE3_EC4A_41E7_C008FF2D914E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF97C5_EFE3_EC4E_41AD_438C2E45CD3F",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF37C4_EFE3_EC4E_41D3_DDA4A164EE2C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -173.36,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0E0BE37_F187_C7AF_41E8_1E1920B30363",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -162.4,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.35,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": 3.15
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC277D0_EFE3_EC46_41D6_6640F72CFAA7",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE87C5_EFE3_EC4E_41E7_4BB98A2371EF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "rotationY": 0,
 "rotationX": 0,
 "yaw": -155,
 "showDuration": 500,
 "showEasing": "cubic_in",
 "hfov": 3.34,
 "hideDuration": 500,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "hideEasing": "cubic_out",
 "id": "popup_76355946_798B_88B2_41DD_AFBF91D1320D",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ]
 },
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "class": "PopupPanoramaOverlay",
 "pitch": -6.19
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC827C4_EFE3_EC4E_41E4_E39992F6576A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF27C4_EFE3_EC4E_41E1_6C6F6F88BEE3",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECDA7C8_EFE3_EC47_41E1_00D785C49512",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 168.33,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E0F13E1D_F187_C763_41E0_91DAE8F4FC44",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -24.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E04A4F67_F187_C5A0_41E6_E0593EE1A39E",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 32.76,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E068AFB7_F187_C4AF_41EC_596D96BEDDAB",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD97CB_EFE3_EC5A_41C6_1EA4167B83D5",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8C7C2_EFE3_EC4A_41E2_51D34AAACE41",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEE7CA_EFE3_EC5A_41DB_4876643494E4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC07CB_EFE3_EC5A_41E5_DB147D9A43FB",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECF07C2_EFE3_EC4A_41ED_FC82F7CDB9A6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 175.93,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 87.61,
   "yaw": 109.76,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  },
  {
   "backwardYaw": 55.11,
   "yaw": -90.51,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
 "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg",
 "label": "Jalan Masuk 3",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
  "this.overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
  "this.overlay_9303F95E_8642_F968_41D4_144496208BD4"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE57C7_EFE3_EC4A_41DF_839991FC6264",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC3E7CE_EFE3_EC5A_41E6_DAC58D78A261",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -81.93,
  "class": "PanoramaCameraPosition",
  "pitch": -3.44
 },
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC357CB_EFE3_EC5A_4191_0F54B7826D70",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -41.05,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E02ABF15_F187_C560_41DB_05786EDCF4DB",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "class": "MapPlayListItem",
   "player": "this.MainViewerMapPlayer"
  }
 ],
 "id": "playList_E17EAD43_F187_C5E0_41E7_409BEBE98F87",
 "class": "PlayList"
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 2.15,
   "yaw": -177.08,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
 "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg",
 "label": "IMG_20260414_121320_00_080",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
  "this.overlay_9430F716_8645_A593_41DF_101C0FB34DE4"
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "id": "ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "id": "ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_0.png",
   "width": 5000,
   "class": "ImageResourceLevel",
   "height": 3000
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_1.png",
   "width": 4096,
   "class": "ImageResourceLevel",
   "height": 2457
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_2.png",
   "width": 2048,
   "class": "ImageResourceLevel",
   "height": 1228
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
   "width": 1024,
   "class": "ImageResourceLevel",
   "height": 614
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_4.png",
   "width": 512,
   "class": "ImageResourceLevel",
   "height": 307
  }
 ]
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -12.8,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E3DD0046_F187_DBE0_41E8_6193CCAF010D",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECD27CA_EFE3_EC5A_41DB_B85C03989169",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 166.67,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC247D0_EFE3_EC46_41E8_7BEA776AE1E2",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC397CE_EFE3_EC5A_41CC_85D25DE94920",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 2.92,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E3ACD02B_F187_DBA0_41E8_313581EC3C08",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECC17CB_EFE3_EC5A_41AB_8A7C51F8097D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 167.75,
   "yaw": 175.14,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 168.34,
   "yaw": -6.27,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
 "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg",
 "label": "Jalan Masuk 5",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_6855F346_7979_F712_41DC_FE1424AD9605",
  "this.overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703"
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC857C2_EFE3_EC48_41CF_5101AD6E9F18",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8A7C4_EFE3_EC4E_41D8_DEC918F76A5E",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCD7CE_EFE3_EC5A_41D9_4EB64B7FC4FE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -12.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E035AEBF_F187_C4A0_41E2_26726F349D03",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 106.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_E3BD0010_F187_DB60_41C9_33E5CC50338D",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCD7CB_EFE3_EC5A_41E8_3A100AC2F945",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC837C1_EFE3_EC46_41D6_0DC86554E6BB",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC8B7C4_EFE3_EC4E_41DD_8FA205F16716",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FEC307D0_EFE3_EC46_41E5_9ADFA3A82EA6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 157.6,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 }
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "class": "MapPlayListItem",
   "player": "this.MainViewerMapPlayer"
  }
 ],
 "id": "playList_E17ECD44_F187_C5E0_41D9_CB037A189EBC",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECE37C7_EFE3_EC4A_41EA_B67240B5F760",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "adjacentPanoramas": [
  {
   "backwardYaw": 109.76,
   "yaw": 87.61,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": 155.92,
   "yaw": -93.07,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
 "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg",
 "label": "Jalan Masuk 2",
 "pitch": 0,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
  "this.overlay_6B475171_797A_130E_41D9_189DA81B6886",
  "this.overlay_931E63E2_8641_A958_41DE_4882C8D7462C"
 ]
},
{
 "id": "ImageResource_FD4689EA_EFE2_A45A_41DC_165EB5D17961",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "id": "ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_0.png",
   "width": 2099,
   "class": "ImageResourceLevel",
   "height": 4740
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_1.png",
   "width": 1813,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_2.png",
   "width": 906,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
   "width": 453,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_4.png",
   "width": 226,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ]
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECCC7CE_EFE3_EC5A_41DA_28F4DB1D9189",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_FECEF7CA_EFE3_EC5A_41E3_3CCDA313D683",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "ImageResource_68A58D6B_799B_8B72_419E_B70A85939243",
 "class": "ImageResource",
 "levels": [
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "playbackBarHeadOpacity": 1,
 "toolTipShadowSpread": 0,
 "id": "MainViewer",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBorderColor": "#000000",
 "toolTipBorderColor": "#FFFFFF",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "width": "100%",
 "toolTipOpacity": 1,
 "shadow": false,
 "toolTipFontSize": "1.11vmin",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "minWidth": 100,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "paddingRight": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowColor": "#333333",
 "playbackBarProgressBorderRadius": 0,
 "playbackBarBorderRadius": 0,
 "height": "100%",
 "playbackBarHeadBorderRadius": 0,
 "class": "ViewerArea",
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "playbackBarBorderSize": 0,
 "transitionMode": "fade_out_fade_in",
 "toolTipShadowHorizontalLength": 0,
 "propagateClick": true,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontFamily": "Arial",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#FF6600",
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "#FFFFFF",
 "toolTipFontColor": "#606060",
 "borderSize": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "minHeight": 50,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressHeight": 10,
 "progressBackgroundOpacity": 1,
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "paddingLeft": 0,
 "displayTooltipInTouchScreens": true,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "toolTipBorderSize": 1,
 "toolTipPaddingRight": 6,
 "toolTipPaddingLeft": 6,
 "progressBorderRadius": 0,
 "toolTipPaddingTop": 4,
 "toolTipDisplayTime": 600,
 "paddingTop": 0,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "paddingBottom": 0,
 "playbackBarHeadHeight": 15,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#000000",
 "transitionDuration": 500,
 "playbackBarBottom": 5,
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarHeadShadowHorizontalLength": 0
},
{
 "id": "Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
 "left": 0,
 "maxHeight": 990,
 "width": 192,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A.png",
 "minHeight": 1,
 "minWidth": 1,
 "top": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 159,
 "click": "if(!this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22.get('visible')){ this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, true, 0, null, null, false) } else { this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false) }",
 "maxWidth": 1211,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "propagateClick": false,
 "data": {
  "name": "Map_Kecil"
 }
},
{
 "id": "Image_DB8978FB_D744_598D_41DC_8A00426BBA2F",
 "maxHeight": 500,
 "width": 364,
 "right": 0,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_DB8978FB_D744_598D_41DC_8A00426BBA2F.png",
 "minHeight": 1,
 "minWidth": 1,
 "top": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 88,
 "maxWidth": 2000,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "propagateClick": false,
 "data": {
  "name": "FKIPUNILA"
 }
},
{
 "data": {
  "name": "Icon"
 },
 "children": [
  "this.Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
  "this.Container_995D295F_88CD_80C1_41D5_A962D030C944"
 ],
 "layout": "absolute",
 "width": 115.05,
 "scrollBarColor": "#000000",
 "id": "Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "horizontalAlign": "left",
 "minWidth": 1,
 "bottom": "0%",
 "paddingRight": 0,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "height": 380.15,
 "paddingTop": 0,
 "class": "Container",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "gap": 10,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "propagateClick": true,
 "overflow": "visible"
},
{
 "playbackBarHeadOpacity": 1,
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "progressBorderColor": "#FFFFFF",
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "left": "5%",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipBorderColor": "#767676",
 "right": "5%",
 "toolTipOpacity": 1,
 "shadow": false,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "minWidth": 1,
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "paddingRight": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowColor": "#333333",
 "playbackBarProgressBorderRadius": 0,
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "class": "ViewerArea",
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "transitionMode": "blending",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "playbackBarBorderSize": 0,
 "playbackBarHeadBorderColor": "#000000",
 "toolTipShadowHorizontalLength": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontFamily": "Arial",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipFontColor": "#606060",
 "borderSize": 0,
 "minHeight": 1,
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "bottom": "5%",
 "progressBarOpacity": 1,
 "top": "5%",
 "paddingLeft": 0,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "playbackBarHeadShadowOpacity": 0.7,
 "click": "this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false)",
 "toolTipBorderSize": 1,
 "displayTooltipInTouchScreens": true,
 "toolTipPaddingTop": 4,
 "toolTipPaddingLeft": 6,
 "progressBorderRadius": 0,
 "toolTipPaddingRight": 6,
 "toolTipDisplayTime": 600,
 "paddingTop": 0,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "paddingBottom": 0,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadShadowBlurRadius": 3,
 "visible": false,
 "playbackBarHeadHeight": 15,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "transitionDuration": 500,
 "data": {
  "name": "map_besar"
 },
 "playbackBarHeadShadowHorizontalLength": 0
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "data": {
  "name": "Container9750"
 },
 "id": "Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
 "left": "0%",
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "horizontalAlign": "left",
 "shadow": false,
 "backgroundColorDirection": "vertical",
 "borderSize": 0,
 "minHeight": 1,
 "width": "100%",
 "layout": "absolute",
 "minWidth": 1,
 "scrollBarMargin": 2,
 "paddingRight": 0,
 "paddingLeft": 0,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "top": "0%",
 "height": "100%",
 "paddingTop": 0,
 "class": "Container",
 "backgroundOpacity": 0.77,
 "borderRadius": 0,
 "gap": 10,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "propagateClick": false,
 "overflow": "scroll"
},
{
 "id": "Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
 "left": "11.73%",
 "maxHeight": 949,
 "horizontalAlign": "center",
 "right": "10.83%",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F.png",
 "minHeight": 1,
 "minWidth": 1,
 "bottom": "0.08%",
 "top": "0%",
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "click": "this.setComponentVisibility(this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978, false, 0, null, null, false); this.setComponentVisibility(this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F, false, 0, null, null, false)",
 "maxWidth": 1263,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "propagateClick": false,
 "data": {
  "name": "Image4661"
 }
},
{
 "id": "Image_D840D102_D75C_687D_41E2_5A69FB769B4F",
 "left": 0,
 "maxHeight": 500,
 "width": 364,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_D840D102_D75C_687D_41E2_5A69FB769B4F.png",
 "minHeight": 1,
 "minWidth": 1,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 88,
 "maxWidth": 2000,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "Pintu_Masuk"
 }
},
{
 "id": "Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA",
 "left": 0,
 "maxHeight": 500,
 "width": 364,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA.png",
 "minHeight": 1,
 "minWidth": 1,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 88,
 "maxWidth": 2000,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "Jalan_Utama"
 }
},
{
 "id": "Image_E287C216_EFE5_A7CA_41C9_5682F1474932",
 "left": 0,
 "maxHeight": 500,
 "width": 364,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_E287C216_EFE5_A7CA_41C9_5682F1474932.png",
 "minHeight": 1,
 "minWidth": 1,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 88,
 "maxWidth": 2000,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "Jalan_Lorong"
 }
},
{
 "id": "Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0",
 "left": 0,
 "maxHeight": 500,
 "width": 364,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0.png",
 "minHeight": 1,
 "minWidth": 1,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 88,
 "maxWidth": 2000,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "Gedung A"
 }
},
{
 "backgroundColorRatios": [
  0
 ],
 "id": "veilPopupPanorama",
 "left": 0,
 "showEffect": {
  "easing": "cubic_in_out",
  "class": "FadeInEffect",
  "duration": 350
 },
 "right": 0,
 "shadow": false,
 "backgroundColorDirection": "vertical",
 "borderSize": 0,
 "minHeight": 0,
 "minWidth": 0,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "backgroundColor": [
  "#000000"
 ],
 "top": 0,
 "paddingTop": 0,
 "class": "UIComponent",
 "backgroundOpacity": 0.55,
 "borderRadius": 0,
 "paddingBottom": 0,
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "UIComponent2477"
 }
},
{
 "backgroundColorRatios": [],
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "right": 0,
 "shadow": false,
 "backgroundColorDirection": "vertical",
 "borderSize": 0,
 "minHeight": 0,
 "minWidth": 0,
 "bottom": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "backgroundColor": [],
 "top": 0,
 "paddingTop": 0,
 "class": "ZoomImage",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "custom",
 "visible": false,
 "propagateClick": false,
 "data": {
  "name": "ZoomImage2478"
 }
},
{
 "fontFamily": "Arial",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "data": {
  "name": "CloseButton2479"
 },
 "layout": "horizontal",
 "id": "closeButtonPopupPanorama",
 "rollOverIconColor": "#666666",
 "showEffect": {
  "easing": "cubic_in_out",
  "class": "FadeInEffect",
  "duration": 350
 },
 "horizontalAlign": "center",
 "fontSize": "1.29vmin",
 "right": 10,
 "shadow": false,
 "backgroundColorDirection": "vertical",
 "borderSize": 0,
 "minHeight": 0,
 "fontColor": "#FFFFFF",
 "iconColor": "#000000",
 "borderColor": "#000000",
 "minWidth": 0,
 "top": 10,
 "shadowColor": "#000000",
 "paddingRight": 5,
 "paddingLeft": 5,
 "iconLineWidth": 5,
 "mode": "push",
 "verticalAlign": "middle",
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "label": "",
 "iconHeight": 20,
 "shadowBlurRadius": 6,
 "paddingTop": 5,
 "class": "CloseButton",
 "pressedIconColor": "#888888",
 "backgroundOpacity": 0.3,
 "iconBeforeLabel": true,
 "borderRadius": 0,
 "gap": 5,
 "paddingBottom": 5,
 "textDecoration": "none",
 "visible": false,
 "fontStyle": "normal",
 "shadowSpread": 1,
 "cursor": "hand",
 "propagateClick": false,
 "fontWeight": "normal",
 "iconWidth": 20
},
{
 "maxHeight": 58,
 "width": 58,
 "id": "IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "transparencyActive": true,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "iconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA.png",
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "mode": "toggle",
 "verticalAlign": "middle",
 "height": 58,
 "maxWidth": 58,
 "paddingTop": 0,
 "pressedRollOverIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed_rollover.png",
 "class": "IconButton",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed.png",
 "cursor": "hand",
 "propagateClick": true,
 "data": {
  "name": "IconButton FULLSCREEN"
 }
},
{
 "maxHeight": 58,
 "width": 58,
 "id": "IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
 "transparencyActive": true,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "iconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48.png",
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "mode": "toggle",
 "verticalAlign": "middle",
 "height": 58,
 "maxWidth": 58,
 "paddingTop": 0,
 "pressedRollOverIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed_rollover.png",
 "class": "IconButton",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed.png",
 "cursor": "hand",
 "propagateClick": true,
 "data": {
  "name": "IconButton MUTE"
 }
},
{
 "maxHeight": 58,
 "width": 58,
 "id": "IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "transparencyActive": true,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "iconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D.png",
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "mode": "push",
 "verticalAlign": "middle",
 "height": 58,
 "maxWidth": 58,
 "paddingTop": 0,
 "class": "IconButton",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D_rollover.png",
 "cursor": "hand",
 "propagateClick": true,
 "data": {
  "name": "IconButton VR"
 }
},
{
 "maxHeight": 58,
 "width": 58,
 "id": "IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "transparencyActive": true,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "iconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70.png",
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "mode": "toggle",
 "verticalAlign": "middle",
 "height": 58,
 "maxWidth": 58,
 "paddingTop": 0,
 "pressedRollOverIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed_rollover.png",
 "class": "IconButton",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed.png",
 "cursor": "hand",
 "propagateClick": true,
 "data": {
  "name": "IconButton HS "
 }
},
{
 "maxHeight": 58,
 "width": 58,
 "id": "IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "transparencyActive": true,
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "iconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30.png",
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "mode": "toggle",
 "verticalAlign": "middle",
 "height": 58,
 "maxWidth": 58,
 "paddingTop": 0,
 "pressedRollOverIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed_rollover.png",
 "class": "IconButton",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed.png",
 "cursor": "hand",
 "propagateClick": true,
 "data": {
  "name": "IconButton GYRO"
 }
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 5.64,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0.png",
      "width": 186,
      "class": "ImageResourceLevel",
      "height": 158
     }
    ]
   },
   "pitch": -2.92,
   "yaw": 2.65,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Parkiran Khusus Karyawan/Staff FKIP Universitas Lampung"
  }
 ],
 "id": "overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.64,
   "yaw": 2.65,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0_0_map.gif",
      "width": 18,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -2.92
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E007DE94_F187_C760_419A_906D7B2DE84A); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.44,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ]
   },
   "pitch": 1.49,
   "yaw": 167.2,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.44,
   "yaw": 167.2,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 1.49
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_E39E9FDE_F187_C4E0_41D6_240BB49FBF5E); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.41,
   "image": "this.AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
   "pitch": -13.93,
   "yaw": -11.67,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6820DD75_7966_F3F6_41CA_314629390F58",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.41,
   "yaw": -11.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_E38EEFF8_F187_C4A0_41CC_DCF98C6E4F80); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.48,
   "image": "this.AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
   "pitch": -11.93,
   "yaw": 167.75,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6B75F511_7966_330E_41C1_69FB2EAB4368",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.48,
   "yaw": 167.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 6.96,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_19_0.png",
      "width": 230,
      "class": "ImageResourceLevel",
      "height": 419
     }
    ]
   },
   "pitch": -3.22,
   "roll": 0,
   "yaw": -73.68,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Akses PIntu Keluar Masuk"
  }
 ],
 "id": "overlay_E596E34A_F01D_A45A_41A2_4E3A37F366FB",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 6.96,
   "yaw": -73.68,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_19_1_0_map.gif",
      "width": 110,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ]
   },
   "pitch": -3.22
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.07,
   "image": "this.AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
   "pitch": -21.42,
   "yaw": 91.55,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.07,
   "yaw": 91.55,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -21.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.openLink('files/file_68B59D5E_799B_8B52_41A5_1BD76220D819.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.82,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ]
   },
   "pitch": -18.74,
   "yaw": -65.78,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.82,
   "yaw": -65.78,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -18.74
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.openLink('files/file_68B62D5F_799B_8B52_41D3_1AB5DB80A5F5.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.79,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ]
   },
   "pitch": -19.73,
   "yaw": -89.47,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.79,
   "yaw": -89.47,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -19.73
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.openLink('files/file_68B7FD5F_799B_8B52_41CF_FCA2B8CC0651.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.85,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ]
   },
   "pitch": -18.04,
   "yaw": -112.17,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.85,
   "yaw": -112.17,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -18.04
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 3.36,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": 1.33,
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.36,
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 1.33
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_74647F32_798A_88D3_41B8_340BE1EA3095, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.22,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0.png",
      "width": 108,
      "class": "ImageResourceLevel",
      "height": 109
     }
    ]
   },
   "pitch": -11.04,
   "yaw": -139.57,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.22,
   "yaw": -139.57,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.04
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_77272795_798A_87D1_41DC_5158A2CBB751, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.11,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ]
   },
   "pitch": 1.94,
   "yaw": -137.43,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.11,
   "yaw": -137.43,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 1.94
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76843F65_798E_8771_41BB_82610C86C03A, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.03,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ]
   },
   "pitch": -13.01,
   "yaw": 159.85,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.03,
   "yaw": 159.85,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -13.01
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76355946_798B_88B2_41DD_AFBF91D1320D, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.34,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": -6.19,
   "yaw": -155,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.34,
   "yaw": -155,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -6.19
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A58D6B_799B_8B72_419E_B70A85939243, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.35,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": -4.59,
   "yaw": -162.29,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.35,
   "yaw": -162.29,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -4.59
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.35,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": 3.15,
   "yaw": -162.4,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.35,
   "yaw": -162.4,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 3.15
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_FD4689EA_EFE2_A45A_41DC_165EB5D17961, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.28,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": 12.27,
   "yaw": -162.18,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.28,
   "yaw": -162.18,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 12.27
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.36,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": 2.16,
   "yaw": -175.86,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.36,
   "yaw": -175.86,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 2.16
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.34,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": -6.63,
   "yaw": -172.51,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.34,
   "yaw": -172.51,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -6.63
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_762D2A32_798B_88D3_41D5_560043672137, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.36,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ]
   },
   "pitch": 1.33,
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6AB40376_7966_37F2_41BB_91B69025F530",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.36,
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": 1.33
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.02,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ]
   },
   "pitch": -13.89,
   "yaw": 175.13,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.02,
   "yaw": 175.13,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -13.89
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E02ABF15_F187_C560_41DB_05786EDCF4DB); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.44,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ]
   },
   "pitch": -1.06,
   "yaw": -73.87,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.44,
   "yaw": -73.87,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -1.06
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 5.29,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_18_0.png",
      "width": 175,
      "class": "ImageResourceLevel",
      "height": 142
     }
    ]
   },
   "pitch": -6.18,
   "roll": 0,
   "yaw": -154.91,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Sertifikat FKIP UNILA"
  }
 ],
 "id": "overlay_FC970083_EFE5_64CA_41EB_0B75F6C33554",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.29,
   "yaw": -154.91,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_18_1_0_map.gif",
      "width": 87,
      "class": "ImageResourceLevel",
      "height": 71
     }
    ]
   },
   "pitch": -6.18
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 7.33,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_20_0.png",
      "width": 242,
      "class": "ImageResourceLevel",
      "height": 205
     }
    ]
   },
   "pitch": 1.5,
   "roll": 0,
   "yaw": -149.11,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Maklumat Pelayanan Informasi"
  }
 ],
 "id": "overlay_FCE1CC1A_EFE3_E3FA_41C0_AA862B7306A7",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.33,
   "yaw": -149.11,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_20_1_0_map.gif",
      "width": 121,
      "class": "ImageResourceLevel",
      "height": 102
     }
    ]
   },
   "pitch": 1.5
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 9.17,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_21_0.png",
      "width": 303,
      "class": "ImageResourceLevel",
      "height": 256
     }
    ]
   },
   "pitch": 3.42,
   "roll": 0,
   "yaw": -162.45,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Sertifikat Peresmian Unit Layanan Terpadu"
  }
 ],
 "id": "overlay_FCBEAF66_EFE2_9C4A_41E5_F5E1E32859AF",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 9.17,
   "yaw": -162.45,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_21_1_0_map.gif",
      "width": 151,
      "class": "ImageResourceLevel",
      "height": 128
     }
    ]
   },
   "pitch": 3.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 5.56,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_22_0.png",
      "width": 183,
      "class": "ImageResourceLevel",
      "height": 271
     }
    ]
   },
   "pitch": -4.49,
   "roll": 0,
   "yaw": -162.45,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Poster 5S"
  }
 ],
 "id": "overlay_FC3FCF08_EFE5_9DC6_41E9_8B69F6C70BF9",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.56,
   "yaw": -162.45,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_22_1_0_map.gif",
      "width": 91,
      "class": "ImageResourceLevel",
      "height": 135
     }
    ]
   },
   "pitch": -4.49
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 6.16,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_23_0.png",
      "width": 204,
      "class": "ImageResourceLevel",
      "height": 158
     }
    ]
   },
   "pitch": -6.6,
   "roll": 0,
   "yaw": -172.65,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Sertifikat FKIP UNILA"
  }
 ],
 "id": "overlay_FB2D8081_EFE6_A4C6_41EC_7B24528FE787",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 6.16,
   "yaw": -172.65,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_23_1_0_map.gif",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 79
     }
    ]
   },
   "pitch": -6.6
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 8.88,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_24_0.png",
      "width": 294,
      "class": "ImageResourceLevel",
      "height": 212
     }
    ]
   },
   "pitch": 2.25,
   "roll": 0,
   "yaw": -175.79,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Maklumat Pelayanan"
  }
 ],
 "id": "overlay_FCC09307_EFE6_A5CA_4192_A8797A2D049C",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.88,
   "yaw": -175.79,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_24_1_0_map.gif",
      "width": 147,
      "class": "ImageResourceLevel",
      "height": 106
     }
    ]
   },
   "pitch": 2.25
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 12.42,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_25_0.png",
      "width": 412,
      "class": "ImageResourceLevel",
      "height": 274
     }
    ]
   },
   "pitch": 12.45,
   "roll": 0,
   "yaw": -162.12,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Layar Monitor Layar Antrian"
  }
 ],
 "id": "overlay_FBE86446_EFE7_EC4A_41E0_AE2F0B940342",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 12.42,
   "yaw": -162.12,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_25_1_0_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 133
     }
    ]
   },
   "pitch": 12.45
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 2.91,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_26_0.png",
      "width": 96,
      "class": "ImageResourceLevel",
      "height": 169
     }
    ]
   },
   "pitch": 2.06,
   "roll": 0,
   "yaw": -137.36,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_FD648B56_EFE7_644A_41C5_9A41B086D22F",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 2.91,
   "yaw": -137.36,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_26_1_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 84
     }
    ]
   },
   "pitch": 2.06
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 9.27,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_27_0.png",
      "width": 307,
      "class": "ImageResourceLevel",
      "height": 781
     }
    ]
   },
   "pitch": -12.61,
   "roll": 0,
   "yaw": -139.74,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Informasi Kalender Akademik"
  }
 ],
 "id": "overlay_FBE1CAD6_EFE5_644A_41E1_2A81DEB5A36A",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 9.27,
   "yaw": -139.74,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_27_1_0_map.gif",
      "width": 78,
      "class": "ImageResourceLevel",
      "height": 199
     }
    ]
   },
   "pitch": -12.61
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 5.98,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_28_0.png",
      "width": 197,
      "class": "ImageResourceLevel",
      "height": 392
     }
    ]
   },
   "pitch": -2.05,
   "roll": 0,
   "yaw": -130.75,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_FC9CEC72_EFE5_7C4A_41E5_3CCA46BC076D",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.98,
   "yaw": -130.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_28_1_0_map.gif",
      "width": 98,
      "class": "ImageResourceLevel",
      "height": 196
     }
    ]
   },
   "pitch": -2.05
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 2.72,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0.png",
      "width": 89,
      "class": "ImageResourceLevel",
      "height": 85
     }
    ]
   },
   "pitch": -1.42,
   "yaw": -130.64,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Ruangan Bagian Umum dan Keuangan"
  }
 ],
 "id": "overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 2.72,
   "yaw": -130.64,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -1.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 58.45,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_29_0.png",
      "width": 1999,
      "class": "ImageResourceLevel",
      "height": 499
     }
    ]
   },
   "pitch": 14.92,
   "yaw": -89.8,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_E5F4907C_F01D_643E_41CC_495C74DF2233",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 58.45,
   "yaw": -89.8,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_29_0_0_map.gif",
      "width": 64,
      "class": "ImageResourceLevel",
      "height": 15
     }
    ]
   },
   "pitch": 14.92
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 12.23,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_30_0.png",
      "width": 405,
      "class": "ImageResourceLevel",
      "height": 928
     }
    ]
   },
   "pitch": -14.95,
   "roll": 0,
   "yaw": 159.67,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Banner Informasi Larangan Judi Online"
  }
 ],
 "id": "overlay_E4D4A8F2_F027_A44A_41EC_B45AE1895D95",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 12.23,
   "yaw": 159.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_30_1_0_map.gif",
      "width": 87,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ]
   },
   "pitch": -14.95
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 90,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_31_00000.png",
      "width": 1892,
      "class": "ImageResourceLevel",
      "height": 1892
     }
    ]
   },
   "pitch": 0,
   "roll": 0,
   "yaw": 0,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Alat Pencetak Nomer Antrian"
  }
 ],
 "id": "overlay_E4E4628C_F022_E4DE_41D5_6270E91A43EC",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 90,
   "yaw": 0,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_31_1_0_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ]
   },
   "pitch": 0
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 53.56,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_32_0.png",
      "width": 1912,
      "class": "ImageResourceLevel",
      "height": 1311
     }
    ]
   },
   "pitch": -48.18,
   "roll": 0,
   "yaw": -60.39,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Kursi Tunggu"
  }
 ],
 "id": "overlay_E57B0517_F02E_ADCA_41E1_D176CBE142F8",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 53.56,
   "yaw": -60.39,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_32_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 137
     }
    ]
   },
   "pitch": -48.18
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 48.91,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_33_0.png",
      "width": 1723,
      "class": "ImageResourceLevel",
      "height": 1350
     }
    ]
   },
   "pitch": -48.96,
   "roll": 0,
   "yaw": -123.71,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Kursi Tunggu"
  }
 ],
 "id": "overlay_E4A07B5A_F02D_A47A_41DD_1440456DCEE4",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 48.91,
   "yaw": -123.71,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_33_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 156
     }
    ]
   },
   "pitch": -48.96
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 46.35,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_34_0.png",
      "width": 1621,
      "class": "ImageResourceLevel",
      "height": 1190
     }
    ]
   },
   "pitch": -44.07,
   "roll": 0,
   "yaw": 127.43,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Kursi Tunggu"
  }
 ],
 "id": "overlay_E436F5B5_F023_6CCE_41DB_C5944A4EBE5D",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 46.35,
   "yaw": 127.43,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_34_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 146
     }
    ]
   },
   "pitch": -44.07
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 51.22,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_35_0.png",
      "width": 1816,
      "class": "ImageResourceLevel",
      "height": 1300
     }
    ]
   },
   "pitch": -45.83,
   "roll": 0,
   "yaw": 68.6,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_E4CE8B0D_F022_A5D8_41E6_448510FC347D",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 51.22,
   "yaw": 68.6,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_35_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 143
     }
    ]
   },
   "pitch": -45.83
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 7.53,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_36_0.png",
      "width": 249,
      "class": "ImageResourceLevel",
      "height": 219
     }
    ]
   },
   "pitch": -11.86,
   "roll": 0,
   "yaw": -23.66,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Kursi Tunggu"
  }
 ],
 "id": "overlay_E5385977_F026_A44A_41C7_70731A630C73",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.53,
   "yaw": -23.66,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_36_1_6_map.gif",
      "width": 124,
      "class": "ImageResourceLevel",
      "height": 109
     }
    ]
   },
   "pitch": -11.86
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 7.5,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_37_0.png",
      "width": 248,
      "class": "ImageResourceLevel",
      "height": 211
     }
    ]
   },
   "pitch": -11.96,
   "roll": 0,
   "yaw": -18.15,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_E628C8FC_F026_E43E_41E0_1A90A8BB5E4A",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.5,
   "yaw": -18.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_37_1_6_map.gif",
      "width": 124,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ]
   },
   "pitch": -11.96
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 7.01,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_38_0.png",
      "width": 231,
      "class": "ImageResourceLevel",
      "height": 210
     }
    ]
   },
   "pitch": -12.29,
   "roll": 0,
   "yaw": -6.39,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Kursi Tunggu"
  }
 ],
 "id": "overlay_E6040789_F025_ECC6_41C9_9CE4AFEF96D1",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.01,
   "yaw": -6.39,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_38_1_6_map.gif",
      "width": 115,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ]
   },
   "pitch": -12.29
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_730DE196_795A_3333_41DD_463039028651, this.camera_E0B47D99_F187_C560_41D5_59BE32890FDA); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.19,
   "image": "this.AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
   "pitch": -5.8,
   "yaw": 23.98,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_69895925_7966_7316_41D9_9483552DC1C3",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.19,
   "yaw": 23.98,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.8
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_E0BF5DB4_F187_C4A0_41E6_DE6D93ECF0D1); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.56,
   "image": "this.AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
   "pitch": -8.94,
   "yaw": -147.24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_699EA298_7966_313F_41C7_796941606DFB",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 6.56,
   "yaw": -147.24,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.94
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7334C51E_795E_1332_41D3_A11F441094B5, this.camera_E0E0BE37_F187_C7AF_41E8_1E1920B30363); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.11,
   "image": "this.AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
   "pitch": -20.6,
   "yaw": 156.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.11,
   "yaw": 156.13,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -20.6
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_E0F13E1D_F187_C763_41E0_91DAE8F4FC44); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.38,
   "image": "this.AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
   "pitch": -14.64,
   "yaw": -113.93,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.38,
   "yaw": -113.93,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.64
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 4.49,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ]
   },
   "pitch": -0.92,
   "yaw": 66.82,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Gedung B"
  }
 ],
 "id": "overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.49,
   "yaw": 66.82,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.92
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 4.49,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ]
   },
   "pitch": -0.92,
   "yaw": -24,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Gedung H"
  }
 ],
 "id": "overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.49,
   "yaw": -24,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.92
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_E0D30DEA_F187_C4A0_41B4_35ACF61ED6B6); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.46,
   "image": "this.AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
   "pitch": -7.95,
   "yaw": 55.11,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.46,
   "yaw": 55.11,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.95
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_E0C16E03_F187_C767_41E7_3BE2916676E9); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.14,
   "image": "this.AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
   "pitch": -20.06,
   "yaw": 168.34,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6AE09342_797A_1713_41D3_2D641E961946",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.14,
   "yaw": 168.34,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -20.06
  }
 ]
},
{
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 4770.17,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5464.92,
  "height": 130.81,
  "y": 4765.74,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 5468.47,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 4481.83,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5464.04,
  "height": 130.81,
  "y": 4477.41,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 3664.66,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5464.92,
  "height": 130.81,
  "y": 3660.23,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 5470.24,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2569.34,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5465.81,
  "height": 130.81,
  "y": 2564.91,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 5496.37,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1982.48,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5491.5,
  "height": 130.81,
  "y": 1978.05,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 5483.08,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1579.43,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5478.66,
  "height": 130.81,
  "y": 1575,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 4894.42,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1576.33,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 4890,
  "height": 130.81,
  "y": 1571.9,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 4212.31,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1576.33,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 4207.88,
  "height": 130.81,
  "y": 1571.9,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 3473.05,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1579.87,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 3468.62,
  "height": 130.81,
  "y": 1575.44,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 115.82,
  "x": 3481.02,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 1304.38,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 130.81,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 3476.59,
  "height": 130.81,
  "y": 1299.95,
  "width": 115.82,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE",
 "class": "AreaHotspotMapOverlay"
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_E0829D82_F187_C561_41C4_EF1C0BE33006); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.39,
   "image": "this.AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
   "pitch": -14.45,
   "yaw": 171.17,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.39,
   "yaw": 171.17,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.45
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Point 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.31,
   "image": "this.AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
   "pitch": 28.47,
   "yaw": -86.07,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 10.31,
   "yaw": -86.07,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 28.47
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9DED682A_84F5_602D_41DB_E83E83F08020, {'iconLineWidth':5,'rollOverIconHeight':20,'pressedIconHeight':20,'rollOverIconColor':'#666666','rollOverBorderColor':'#000000','pressedBorderSize':0,'paddingLeft':5,'rollOverIconWidth':20,'paddingRight':5,'backgroundOpacity':0.3,'rollOverBackgroundOpacity':0.3,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'backgroundColorDirection':'vertical','pressedIconColor':'#888888','paddingTop':5,'iconHeight':20,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderSize':0,'pressedIconWidth':20,'iconColor':'#000000','rollOverIconLineWidth':5,'pressedBorderColor':'#000000','iconWidth':20,'borderColor':'#000000','rollOverBorderSize':0,'paddingBottom':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColorDirection':'vertical','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconLineWidth':5,'rollOverBackgroundColorDirection':'vertical'}, this.ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Point 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.73,
   "image": "this.AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
   "pitch": 11.92,
   "yaw": -145.66,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.73,
   "yaw": -145.66,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 11.92
  }
 ]
},
{
 "id": "overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E",
 "bleaching": 0.7,
 "pitch": 75.93,
 "yaw": 153.34,
 "class": "LensFlarePanoramaOverlay",
 "bleachingDistance": 0.4
},
{
 "map": {
  "width": 168.03,
  "x": 7063.87,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 6067.26,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7063.87,
  "height": 189.77,
  "y": 6067.26,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9DD49349_905D_2289_41C2_711505566A19",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 7067.83,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 5770.17,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7067.83,
  "height": 189.77,
  "y": 5770.17,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 7068.49,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 4986.51,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7068.49,
  "height": 189.77,
  "y": 4986.51,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 7067.17,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 3872.09,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7067.17,
  "height": 189.77,
  "y": 3872.09,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 7108.77,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 3302.99,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7108.77,
  "height": 189.77,
  "y": 3302.99,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 7075.75,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2875.84,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 7075.75,
  "height": 189.77,
  "y": 2875.84,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 6575.29,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2877.16,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 6575.29,
  "height": 189.77,
  "y": 2877.16,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 5779.05,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2881.78,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5779.05,
  "height": 189.77,
  "y": 2881.78,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 5079.86,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_8_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2886.41,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5079.86,
  "height": 189.77,
  "y": 2886.41,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_8.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9C8E8AFD_9065_2389_41D9_61645182ACC6",
 "class": "AreaHotspotMapOverlay"
},
{
 "map": {
  "width": 168.03,
  "x": 5077.88,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ]
  },
  "y": 2613.08,
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "height": 189.77,
  "offsetX": 0
 },
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "image": {
  "x": 5077.88,
  "height": 189.77,
  "y": 2613.08,
  "width": 168.03,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ]
  },
  "class": "HotspotMapOverlayImage"
 },
 "useHandCursor": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D",
 "class": "AreaHotspotMapOverlay"
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_E010CE6C_F187_C7A0_41E6_8AA00D61D1C1); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.64,
   "image": "this.AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
   "pitch": -4.04,
   "yaw": 6.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.64,
   "yaw": 6.64,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -4.04
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.2,
   "image": "this.AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
   "pitch": -18.91,
   "yaw": -173.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6B7F6870_7966_11F0_41C8_0219E9813E08",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.2,
   "yaw": -173.47,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -18.91
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": true,
 "data": {
  "label": "Polygon"
 },
 "items": [
  {
   "hfov": 20.02,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_3_0.png",
      "width": 668,
      "class": "ImageResourceLevel",
      "height": 1629
     }
    ]
   },
   "pitch": -6.07,
   "roll": 0,
   "yaw": 139.6,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "id": "overlay_E6950FD0_F022_BC46_41E1_E6C5FEA3F2FD",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 20.02,
   "yaw": 139.6,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_3_1_0_map.gif",
      "width": 82,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ]
   },
   "pitch": -6.07
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D, this.camera_E3ACD02B_F187_DBA0_41E8_313581EC3C08); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.53,
   "image": "this.AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
   "pitch": 2.96,
   "yaw": 2.15,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 12.53,
   "yaw": 2.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 2.96
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C, this.camera_E3DD0046_F187_DBE0_41E8_6193CCAF010D); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 3.44,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ]
   },
   "pitch": -0.73,
   "yaw": -31.31,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.44,
   "yaw": -31.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ]
   },
   "pitch": -0.73
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A, this.camera_E3BD0010_F187_DB60_41C9_33E5CC50338D); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Loket Administrasi Dekanat Gedung A"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.8,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0.png",
      "width": 192,
      "class": "ImageResourceLevel",
      "height": 203
     }
    ]
   },
   "pitch": 4.18,
   "yaw": 138.95,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "id": "overlay_955BD558_86DE_7862_4180_B86C82E09447",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.8,
   "yaw": 138.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 4.18
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_E068AFB7_F187_C4AF_41EC_596D96BEDDAB); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.56,
   "image": "this.AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
   "pitch": -8.99,
   "yaw": -23.54,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_68329017_797E_1132_41D9_4A43DED4B69B",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.56,
   "yaw": -23.54,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.99
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_E078EF8E_F187_C561_41C7_898596D1EE1A); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.41,
   "image": "this.AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
   "pitch": -13.94,
   "yaw": 155.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.41,
   "yaw": 155.92,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.94
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 7.87,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ]
   },
   "pitch": 0.34,
   "yaw": 63.98,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Area Gedung C, Gedung D, Gedung E, Gedung J"
  }
 ],
 "id": "overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.87,
   "yaw": 63.98,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 0.34
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_E3F37079_F187_DBA0_41EC_B532F1ADB547); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.4,
   "image": "this.AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
   "pitch": -14.17,
   "yaw": -90.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.4,
   "yaw": -90.51,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.17
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_E3C3B05F_F187_DB9F_41E5_3C5A2D34B4FF); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.55,
   "image": "this.AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
   "pitch": -9.47,
   "yaw": 109.76,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.55,
   "yaw": 109.76,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.47
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 7.87,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ]
   },
   "pitch": 1.11,
   "yaw": 158.68,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Mushola Ulul Albab FKIP UNILA"
  }
 ],
 "id": "overlay_9303F95E_8642_F968_41D4_144496208BD4",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.87,
   "yaw": 158.68,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.11
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E0A3DDCE_F187_C4E1_41DF_6DD1A32DC178); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.22,
   "image": "this.AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
   "pitch": -42.13,
   "yaw": -177.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 9.22,
   "yaw": -177.08,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -42.13
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 10.08,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0.png",
      "width": 334,
      "class": "ImageResourceLevel",
      "height": 237
     }
    ]
   },
   "pitch": -4.88,
   "yaw": -19.64,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Loket Administrasi Untuk Proposal Tenaga Pendidik"
  }
 ],
 "id": "overlay_9430F716_8645_A593_41DF_101C0FB34DE4",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 10.08,
   "yaw": -19.64,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 15
     }
    ]
   },
   "pitch": -4.88
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_E024FEEB_F187_C4A0_41C0_32A72E1A20CA); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.46,
   "image": "this.AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
   "pitch": -12.66,
   "yaw": -6.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6855F346_7979_F712_41DC_FE1424AD9605",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.46,
   "yaw": -6.27,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.66
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_E035AEBF_F187_C4A0_41E2_26726F349D03); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.32,
   "image": "this.AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
   "pitch": -16.14,
   "yaw": 175.14,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.32,
   "yaw": 175.14,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -16.14
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_E04A4F67_F187_C5A0_41E6_E0593EE1A39E); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.59,
   "image": "this.AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
   "pitch": -7.45,
   "yaw": -93.07,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.59,
   "yaw": -93.07,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.45
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_E05AAF3E_F187_C5A0_41E5_2362ABB9D3C3); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "data": {
  "label": "Circle Arrow 02b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.45,
   "image": "this.AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
   "pitch": -12.94,
   "yaw": 87.61,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6B475171_797A_130E_41D9_189DA81B6886",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.45,
   "yaw": 87.61,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.94
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "data": {
  "label": "Image"
 },
 "items": [
  {
   "hfov": 7.87,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ]
   },
   "pitch": -2.49,
   "yaw": 29.45,
   "class": "HotspotPanoramaOverlayImage"
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "toolTip": "Mushola Ulul Albab FKIP UNILA"
  }
 ],
 "id": "overlay_931E63E2_8641_A958_41DE_4882C8D7462C",
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.87,
   "yaw": 29.45,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -2.49
  }
 ]
},
{
 "data": {
  "name": "button menu sup"
 },
 "layout": "horizontal",
 "width": 110,
 "scrollBarColor": "#000000",
 "id": "Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "minHeight": 1,
 "horizontalAlign": "center",
 "minWidth": 1,
 "top": "0%",
 "scrollBarMargin": 2,
 "paddingRight": 0,
 "paddingLeft": 0,
 "contentOpaque": false,
 "verticalAlign": "middle",
 "height": 110,
 "paddingTop": 0,
 "class": "Container",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "gap": 10,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "propagateClick": true,
 "overflow": "visible"
},
{
 "data": {
  "name": "-button set"
 },
 "children": [
  "this.Image_DA8FB586_D791_A69E_41DD_9510A30C3BB5",
  "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
  "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
  "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
  "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
  "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA"
 ],
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "id": "Container_995D295F_88CD_80C1_41D5_A962D030C944",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "horizontalAlign": "center",
 "shadow": false,
 "borderSize": 0,
 "layout": "vertical",
 "minHeight": 1,
 "width": "91.308%",
 "minWidth": 1,
 "bottom": "0%",
 "paddingRight": 0,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "height": "98.343%",
 "paddingTop": 0,
 "class": "Container",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "gap": 3,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "propagateClick": true,
 "overflow": "scroll"
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "rowCount": 6,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "colCount": 4,
 "id": "AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
 "class": "AnimatedImageResource",
 "frameDuration": 41
},
{
 "cursor": "hand",
 "maxHeight": 1080,
 "horizontalAlign": "center",
 "id": "Image_DA8FB586_D791_A69E_41DD_9510A30C3BB5",
 "width": "63.81%",
 "shadow": false,
 "borderSize": 0,
 "url": "skin/Image_DA8FB586_D791_A69E_41DD_9510A30C3BB5.png",
 "minHeight": 1,
 "minWidth": 1,
 "paddingRight": 0,
 "paddingLeft": 0,
 "verticalAlign": "middle",
 "height": 51.6,
 "click": "this.openLink('files/file_E1106CDC_F180_C4E0_41E7_5B76A66015E6.pdf', '_blank')",
 "maxWidth": 1080,
 "paddingTop": 0,
 "class": "Image",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "paddingBottom": 0,
 "scaleMode": "fit_inside",
 "propagateClick": false,
 "data": {
  "name": "Image1824"
 }
}],
 "start": "this.init(); this.playList_E17E9D44_F187_C5E0_4173_CD28C7245410.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA].forEach(function(component) { component.set('visible', false); }) }",
 "data": {
  "name": "Player460"
 },
 "children": [
  "this.MainViewer",
  "this.Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
  "this.Image_DB8978FB_D744_598D_41DC_8A00426BBA2F",
  "this.Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
  "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
  "this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
  "this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
  "this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F",
  "this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA",
  "this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932",
  "this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "id": "rootPlayer",
 "mobileMipmappingEnabled": false,
 "vrPolyfillScale": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "horizontalAlign": "left",
 "shadow": false,
 "borderSize": 0,
 "minHeight": 20,
 "backgroundPreloadEnabled": true,
 "width": "100%",
 "defaultVRPointer": "laser",
 "buttonToggleFullscreen": "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "minWidth": 20,
 "scrollBarMargin": 2,
 "paddingRight": 0,
 "downloadEnabled": false,
 "paddingLeft": 0,
 "scripts": {
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "unregisterKey": function(key){  delete window[key]; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "registerKey": function(key, value){  window[key] = value; },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "existsKey": function(key){  return key in window; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "getKey": function(key){  return window[key]; }
 },
 "overflow": "visible",
 "contentOpaque": false,
 "verticalAlign": "top",
 "height": "100%",
 "layout": "absolute",
 "paddingTop": 0,
 "class": "Player",
 "borderRadius": 0,
 "gap": 10,
 "paddingBottom": 0,
 "buttonToggleMute": "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
 "propagateClick": false,
 "mouseWheelEnabled": true,
 "scrollBarWidth": 10,
 "desktopMipmappingEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
