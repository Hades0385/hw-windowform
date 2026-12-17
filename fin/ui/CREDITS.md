# 介面與聲音素材

| 素材 | 來源 | 使用與再散布 |
| --- | --- | --- |
| 棋盤圖標、標題與對弈介面 | 以 SVG、CSS 與文字製作。主視覺切換、斜紋和薄荷綠配色參考 [TV アニメ「佐々木とピーちゃん」](https://sasapi-anime.com/)。 | 網站的圖片、標誌和程式碼未納入本作。 |
| 首頁立繪與頭像 | 沿用本專案已有的 `cutin-naofumi-*`、`cutin-filo-*` 和 `cutin-raphtalia-*`。 | 角色及相關權利歸原權利人所有。 |
| 首頁、對弈與結算背景音樂 | 專案提供的 `bgm/main.mp3`。 | 曲目來源與授權範圍未註明。 |
| Lv.3～5 技能背景音樂 | 專案提供的 `bgm/skill.mp3`。 | 曲目來源與授權範圍未註明。 |
| 黑白落子 | billhails2 的 [GoStoneSounds.ogg](https://freesound.org/people/billhails2/sounds/588317/)，五段雲子落在兩種棋盤上的錄音。 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，剪輯、濾波、調整音量與淡出後收錄於 `src/app/go-stones.wav`。 |
| 提子與終局清子 | Anthousai 的 [玻璃彈珠落入陶碗實錄](https://freesound.org/people/Anthousai/sounds/448318/)。 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，轉為單聲道並剪輯、調整音量後收錄於同一音檔。 |
| 魔法蓄能與殘響 | JaggedStone 的 [Magic Spell SFX](https://opengameart.org/content/magic-spell-sfx) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，選用 magical 1～7。 |
| 破風、揮劍、鎖扣、金屬摩擦與碎裂 | Vehicle（Jan Schupke）的 [Fantasy Sound Effects (Tinysized SFX)](https://opengameart.org/content/fantasy-sound-effects-tinysized-sfx) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，取用部分實錄。 |
| 盾面與金屬共鳴 | BMacZero（Brian MacIntosh）的 [Metal Impact Sounds](https://opengameart.org/content/metal-impact-sounds) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，選用 bing1、bong1、clink1。 |
| 風聲、鳥鳴、建造、警鐘、治癒、切入字印與備用技能音效 | 以 Web Audio 振盪器、合成噪音與濾波器即時產生。 | 本作品的原創組成，可隨本作品的原始碼和靜態建置散布。 |
| 角色反應台詞 | 本次作業編寫的遊戲台詞。角色名字出自《盾之勇者成名錄》。 | 台詞可隨本作品的原始碼和靜態建置散布。已存在的角色名稱由原權利人保有各自權利。 |

上述三組技能素材經剪輯、變速、濾波與立體聲混響，搭配合成低頻、風壓和鐘聲，混製為 `src/app/spells.mp3` 的 11 段技能音效。

標題與部分粗體字使用 [Noto Sans TC Black](https://fonts.google.com/noto/specimen/Noto+Sans+TC) 的本機字型子集，依 [SIL Open Font License 1.1](../fonts/OFL.txt) 散布。內文使用裝置的繁體中文系統字型。
