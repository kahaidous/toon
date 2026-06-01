# Multi-Tokenizer Benchmark Results

## Summary

| Dataset | Format | GPT (o200k) | Claude (API) | LLaMA 3.1 | Mistral 7B | Qwen 2.5 | Gemma 2 | Phi-3 |
|---------|--------|-------------|--------------|-----------|------------|----------|---------|-------|
| tabular | json-pretty | 127050 | 157061 | 127694 | 177201 | 141084 | 158921 | 177416 |
| tabular | json-compact | 79046 | 95096 | 79689 | 115236 | 93079 | 96955 | 115451 |
| tabular | toon | 49966 | 59073 | 50392 | 75214 | 63780 | 66931 | 75429 |
| tabular | yaml | 100033 | 115093 | 100708 | 124834 | 114100 | 116673 | 130163 |
| tabular | xml | 146596 | 187120 | 146619 | 219235 | 160004 | 182957 | 219474 |
| nested | json-pretty | 109574 | 132665 | 109964 | 148071 | 124443 | 138392 | 146198 |
| nested | json-compact | 69528 | 81206 | 68917 | 96112 | 83396 | 85433 | 94240 |
| nested | toon | 73246 | 83522 | 73509 | 97460 | 87993 | 89303 | 97253 |
| nested | yaml | 85451 | 95955 | 85214 | 109506 | 99696 | 101506 | 110070 |
| nested | xml | 123272 | 148460 | 122767 | 165090 | 137246 | 151953 | 160765 |
| analytics | json-pretty | 22254 | 24454 | 22255 | 29849 | 26925 | 28389 | 29849 |
| analytics | json-compact | 14220 | 14227 | 14220 | 19622 | 18890 | 18161 | 19622 |
| analytics | toon | 9124 | 8767 | 9125 | 13435 | 13797 | 13431 | 13434 |
| analytics | yaml | 17867 | 18604 | 17868 | 23635 | 22538 | 22540 | 23634 |
| analytics | xml | 26625 | 28821 | 26626 | 34947 | 31296 | 32027 | 35676 |
| github | json-pretty | 15144 | 17365 | 14976 | 20771 | 18455 | 19536 | 20959 |
| github | json-compact | 11454 | 12502 | 11284 | 15911 | 14763 | 14677 | 16098 |
| github | toon | 8744 | 9234 | 8775 | 12843 | 12255 | 12284 | 12928 |
| github | yaml | 13128 | 14439 | 12962 | 17535 | 16454 | 16618 | 17711 |
| github | xml | 17095 | 19760 | 16700 | 23361 | 20179 | 21026 | 23653 |
| event-logs | json-pretty | 181141 | 203878 | 178770 | 234311 | 208769 | 227804 | 234790 |
| event-logs | json-compact | 128480 | 135662 | 124108 | 165208 | 154107 | 157812 | 164799 |
| event-logs | toon | 154032 | 162103 | 151661 | 192538 | 181662 | 186031 | 195392 |
| event-logs | yaml | 155346 | 161416 | 152975 | 191849 | 182974 | 184712 | 194704 |
| event-logs | xml | 205796 | 231193 | 199425 | 260739 | 229424 | 252232 | 262106 |
| nested-config | json-pretty | 905 | 1131 | 914 | 1197 | 960 | 1117 | 1205 |
| nested-config | json-compact | 552 | 674 | 551 | 739 | 597 | 619 | 728 |
| nested-config | toon | 620 | 736 | 628 | 786 | 674 | 721 | 790 |
| nested-config | yaml | 662 | 786 | 673 | 833 | 719 | 772 | 835 |
| nested-config | xml | 997 | 1206 | 996 | 1309 | 1042 | 1178 | 1320 |
| huggingface-datasets | json-pretty | 72190 | 88930 | 72543 | 94278 | 78212 | 89116 | 94909 |
| huggingface-datasets | json-compact | 56046 | 65216 | 56198 | 70668 | 61867 | 65407 | 71200 |
| huggingface-datasets | toon | 58072 | 67678 | 58443 | 72978 | 64211 | 67977 | 73835 |
| huggingface-datasets | yaml | 70030 | 78225 | 70544 | 84697 | 76237 | 78625 | 85432 |
| huggingface-datasets | xml | 96064 | 111840 | 96239 | 118360 | 101912 | 111646 | 119110 |
| npm-packages | json-pretty | 44622 | 53661 | 44591 | 59869 | 48891 | 56623 | 59960 |
| npm-packages | json-compact | 29681 | 34560 | 29316 | 40668 | 33616 | 36202 | 40027 |
| npm-packages | toon | 33557 | 38917 | 33515 | 44102 | 37827 | 41836 | 44254 |
| npm-packages | yaml | 34950 | 39829 | 34934 | 45140 | 39237 | 42878 | 45249 |
| npm-packages | xml | 51199 | 60950 | 51017 | 68922 | 55315 | 63097 | 69749 |
| countries | json-pretty | 42838 | 51418 | 44055 | 54592 | 44339 | 48655 | 54061 |
| countries | json-compact | 30738 | 36084 | 31786 | 39256 | 32070 | 31666 | 37564 |
| countries | toon | 33302 | 39627 | 34657 | 41932 | 35029 | 36564 | 41045 |
| countries | yaml | 33786 | 39669 | 35143 | 41969 | 35513 | 36660 | 41081 |
| countries | xml | 46586 | 55928 | 47642 | 60014 | 47931 | 52779 | 59467 |

## Bootstrap Analysis (N=30, sample=50%, mean ± std)

| Dataset | Format | Tokenizer | Mean | Std | 95% CI |
|---------|--------|-----------|------|-----|--------|
| tabular | json-pretty | gpt-o200k | 63531 | 77 | [63503, 63558] |
| tabular | json-pretty | claude-api | 78560 | 68 | [78536, 78584] |
| tabular | json-pretty | llama-3.1 | 63879 | 65 | [63856, 63902] |
| tabular | json-pretty | mistral-7b | 88589 | 82 | [88560, 88618] |
| tabular | json-pretty | qwen-2.5 | 70565 | 69 | [70540, 70590] |
| tabular | json-pretty | gemma-2 | 79461 | 63 | [79438, 79484] |
| tabular | json-pretty | phi-3 | 88717 | 72 | [88691, 88743] |
| tabular | json-compact | gpt-o200k | 39514 | 57 | [39493, 39534] |
| tabular | json-compact | claude-api | 47525 | 73 | [47498, 47551] |
| tabular | json-compact | llama-3.1 | 39849 | 56 | [39829, 39869] |
| tabular | json-compact | mistral-7b | 57611 | 105 | [57574, 57649] |
| tabular | json-compact | qwen-2.5 | 46544 | 59 | [46523, 46565] |
| tabular | json-compact | gemma-2 | 48463 | 67 | [48439, 48486] |
| tabular | json-compact | phi-3 | 57725 | 74 | [57699, 57752] |
| tabular | toon | gpt-o200k | 24997 | 75 | [24970, 25024] |
| tabular | toon | claude-api | 29540 | 80 | [29511, 29568] |
| tabular | toon | llama-3.1 | 25212 | 56 | [25192, 25232] |
| tabular | toon | mistral-7b | 37616 | 74 | [37590, 37642] |
| tabular | toon | qwen-2.5 | 31899 | 64 | [31876, 31922] |
| tabular | toon | gemma-2 | 33491 | 64 | [33468, 33513] |
| tabular | toon | phi-3 | 37702 | 85 | [37672, 37733] |
| tabular | yaml | gpt-o200k | 41610 | 414 | [41462, 41758] |
| tabular | yaml | claude-api | 47421 | 487 | [47247, 47596] |
| tabular | yaml | llama-3.1 | 41717 | 455 | [41554, 41880] |
| tabular | yaml | mistral-7b | 51820 | 568 | [51617, 52023] |
| tabular | yaml | qwen-2.5 | 47635 | 420 | [47484, 47785] |
| tabular | yaml | gemma-2 | 48696 | 555 | [48497, 48894] |
| tabular | yaml | phi-3 | 53915 | 510 | [53732, 54097] |
| tabular | xml | gpt-o200k | 73278 | 64 | [73256, 73301] |
| tabular | xml | claude-api | 93564 | 95 | [93530, 93598] |
| tabular | xml | llama-3.1 | 73316 | 67 | [73292, 73340] |
| tabular | xml | mistral-7b | 109608 | 93 | [109575, 109641] |
| tabular | xml | qwen-2.5 | 79985 | 69 | [79961, 80010] |
| tabular | xml | gemma-2 | 91473 | 72 | [91447, 91499] |
| tabular | xml | phi-3 | 109707 | 95 | [109673, 109740] |
| nested | json-pretty | gpt-o200k | 54759 | 485 | [54586, 54933] |
| nested | json-pretty | claude-api | 66298 | 677 | [66056, 66540] |
| nested | json-pretty | llama-3.1 | 55096 | 795 | [54811, 55381] |
| nested | json-pretty | mistral-7b | 74127 | 962 | [73783, 74471] |
| nested | json-pretty | qwen-2.5 | 62223 | 618 | [62002, 62444] |
| nested | json-pretty | gemma-2 | 69189 | 847 | [68886, 69492] |
| nested | json-pretty | phi-3 | 72922 | 988 | [72568, 73275] |
| nested | json-compact | gpt-o200k | 34718 | 450 | [34557, 34879] |
| nested | json-compact | claude-api | 40562 | 475 | [40392, 40732] |
| nested | json-compact | llama-3.1 | 34342 | 429 | [34189, 34495] |
| nested | json-compact | mistral-7b | 48170 | 609 | [47952, 48388] |
| nested | json-compact | qwen-2.5 | 41689 | 464 | [41523, 41855] |
| nested | json-compact | gemma-2 | 42656 | 478 | [42485, 42827] |
| nested | json-compact | phi-3 | 47167 | 482 | [46995, 47340] |
| nested | toon | gpt-o200k | 36566 | 316 | [36453, 36679] |
| nested | toon | claude-api | 41809 | 430 | [41655, 41962] |
| nested | toon | llama-3.1 | 36843 | 300 | [36736, 36951] |
| nested | toon | mistral-7b | 48583 | 392 | [48443, 48723] |
| nested | toon | qwen-2.5 | 43949 | 358 | [43821, 44077] |
| nested | toon | gemma-2 | 44665 | 428 | [44512, 44818] |
| nested | toon | phi-3 | 48607 | 366 | [48476, 48738] |
| nested | yaml | gpt-o200k | 34454 | 753 | [34184, 34723] |
| nested | yaml | claude-api | 38286 | 941 | [37949, 38623] |
| nested | yaml | llama-3.1 | 34176 | 907 | [33852, 34501] |
| nested | yaml | mistral-7b | 43950 | 1137 | [43543, 44357] |
| nested | yaml | qwen-2.5 | 39619 | 985 | [39267, 39972] |
| nested | yaml | gemma-2 | 41012 | 1062 | [40632, 41391] |
| nested | yaml | phi-3 | 43803 | 1003 | [43444, 44161] |
| nested | xml | gpt-o200k | 61616 | 735 | [61353, 61879] |
| nested | xml | claude-api | 74420 | 926 | [74089, 74752] |
| nested | xml | llama-3.1 | 61341 | 659 | [61105, 61577] |
| nested | xml | mistral-7b | 82279 | 995 | [81923, 82635] |
| nested | xml | qwen-2.5 | 68703 | 915 | [68375, 69030] |
| nested | xml | gemma-2 | 76139 | 1170 | [75721, 76558] |
| nested | xml | phi-3 | 80355 | 1062 | [79975, 80735] |
| analytics | json-pretty | gpt-o200k | 11100 | 3 | [11099, 11101] |
| analytics | json-pretty | claude-api | 12203 | 3 | [12202, 12204] |
| analytics | json-pretty | llama-3.1 | 11102 | 3 | [11101, 11103] |
| analytics | json-pretty | mistral-7b | 14889 | 10 | [14885, 14892] |
| analytics | json-pretty | qwen-2.5 | 13431 | 10 | [13427, 13434] |
| analytics | json-pretty | gemma-2 | 14161 | 10 | [14158, 14165] |
| analytics | json-pretty | phi-3 | 14889 | 10 | [14886, 14893] |
| analytics | json-compact | gpt-o200k | 7093 | 3 | [7091, 7094] |
| analytics | json-compact | claude-api | 7100 | 4 | [7099, 7101] |
| analytics | json-compact | llama-3.1 | 7092 | 3 | [7091, 7093] |
| analytics | json-compact | mistral-7b | 9790 | 10 | [9786, 9793] |
| analytics | json-compact | qwen-2.5 | 9421 | 9 | [9418, 9425] |
| analytics | json-compact | gemma-2 | 9057 | 9 | [9053, 9060] |
| analytics | json-compact | phi-3 | 9786 | 10 | [9783, 9790] |
| analytics | toon | gpt-o200k | 4559 | 4 | [4557, 4560] |
| analytics | toon | claude-api | 4386 | 3 | [4385, 4387] |
| analytics | toon | llama-3.1 | 4559 | 3 | [4558, 4561] |
| analytics | toon | mistral-7b | 6711 | 10 | [6707, 6714] |
| analytics | toon | qwen-2.5 | 6893 | 10 | [6890, 6897] |
| analytics | toon | gemma-2 | 6708 | 11 | [6704, 6712] |
| analytics | toon | phi-3 | 6708 | 9 | [6705, 6711] |
| analytics | yaml | gpt-o200k | 7406 | 129 | [7360, 7452] |
| analytics | yaml | claude-api | 7725 | 128 | [7679, 7771] |
| analytics | yaml | llama-3.1 | 7429 | 162 | [7371, 7486] |
| analytics | yaml | mistral-7b | 9755 | 238 | [9670, 9841] |
| analytics | yaml | qwen-2.5 | 9205 | 270 | [9109, 9302] |
| analytics | yaml | gemma-2 | 9260 | 266 | [9165, 9355] |
| analytics | yaml | phi-3 | 9730 | 224 | [9650, 9810] |
| analytics | xml | gpt-o200k | 13276 | 4 | [13274, 13277] |
| analytics | xml | claude-api | 14375 | 3 | [14374, 14376] |
| analytics | xml | llama-3.1 | 13278 | 3 | [13277, 13279] |
| analytics | xml | mistral-7b | 17428 | 7 | [17426, 17431] |
| analytics | xml | qwen-2.5 | 15610 | 9 | [15607, 15613] |
| analytics | xml | gemma-2 | 15970 | 11 | [15966, 15974] |
| analytics | xml | phi-3 | 17789 | 10 | [17786, 17793] |
| github | json-pretty | gpt-o200k | 7561 | 117 | [7519, 7603] |
| github | json-pretty | claude-api | 8664 | 163 | [8606, 8722] |
| github | json-pretty | llama-3.1 | 7520 | 102 | [7484, 7557] |
| github | json-pretty | mistral-7b | 10397 | 136 | [10349, 10446] |
| github | json-pretty | qwen-2.5 | 9206 | 136 | [9158, 9255] |
| github | json-pretty | gemma-2 | 9750 | 118 | [9707, 9792] |
| github | json-pretty | phi-3 | 10492 | 142 | [10441, 10543] |
| github | json-compact | gpt-o200k | 5703 | 114 | [5662, 5743] |
| github | json-compact | claude-api | 6263 | 153 | [6208, 6317] |
| github | json-compact | llama-3.1 | 5677 | 137 | [5628, 5726] |
| github | json-compact | mistral-7b | 7952 | 131 | [7906, 7999] |
| github | json-compact | qwen-2.5 | 7359 | 99 | [7323, 7395] |
| github | json-compact | gemma-2 | 7315 | 130 | [7269, 7361] |
| github | json-compact | phi-3 | 8006 | 145 | [7954, 8058] |
| github | toon | gpt-o200k | 4414 | 116 | [4372, 4455] |
| github | toon | claude-api | 4705 | 194 | [4635, 4774] |
| github | toon | llama-3.1 | 4403 | 125 | [4359, 4448] |
| github | toon | mistral-7b | 6438 | 169 | [6378, 6499] |
| github | toon | qwen-2.5 | 6155 | 116 | [6113, 6196] |
| github | toon | gemma-2 | 6147 | 145 | [6096, 6199] |
| github | toon | phi-3 | 6462 | 145 | [6410, 6514] |
| github | yaml | gpt-o200k | 5224 | 255 | [5133, 5315] |
| github | yaml | claude-api | 5882 | 373 | [5749, 6016] |
| github | yaml | llama-3.1 | 5180 | 315 | [5067, 5293] |
| github | yaml | mistral-7b | 7184 | 379 | [7049, 7320] |
| github | yaml | qwen-2.5 | 6666 | 332 | [6547, 6785] |
| github | yaml | gemma-2 | 6720 | 377 | [6586, 6855] |
| github | yaml | phi-3 | 6868 | 384 | [6731, 7006] |
| github | xml | gpt-o200k | 8558 | 122 | [8514, 8601] |
| github | xml | claude-api | 9878 | 127 | [9832, 9923] |
| github | xml | llama-3.1 | 8343 | 106 | [8305, 8380] |
| github | xml | mistral-7b | 11675 | 144 | [11623, 11726] |
| github | xml | qwen-2.5 | 10077 | 108 | [10038, 10115] |
| github | xml | gemma-2 | 10528 | 123 | [10484, 10572] |
| github | xml | phi-3 | 11838 | 197 | [11768, 11909] |
| event-logs | json-pretty | gpt-o200k | 90543 | 845 | [90241, 90846] |
| event-logs | json-pretty | claude-api | 102196 | 973 | [101848, 102544] |
| event-logs | json-pretty | llama-3.1 | 89480 | 855 | [89174, 89786] |
| event-logs | json-pretty | mistral-7b | 117192 | 1168 | [116774, 117610] |
| event-logs | json-pretty | qwen-2.5 | 104310 | 893 | [103990, 104629] |
| event-logs | json-pretty | gemma-2 | 113639 | 958 | [113296, 113982] |
| event-logs | json-pretty | phi-3 | 117302 | 1002 | [116944, 117661] |
| event-logs | json-compact | gpt-o200k | 64233 | 698 | [63983, 64483] |
| event-logs | json-compact | claude-api | 67790 | 778 | [67511, 68068] |
| event-logs | json-compact | llama-3.1 | 61825 | 830 | [61528, 62122] |
| event-logs | json-compact | mistral-7b | 82412 | 740 | [82147, 82677] |
| event-logs | json-compact | qwen-2.5 | 77156 | 756 | [76885, 77426] |
| event-logs | json-compact | gemma-2 | 78687 | 871 | [78375, 78999] |
| event-logs | json-compact | phi-3 | 82491 | 743 | [82225, 82757] |
| event-logs | toon | gpt-o200k | 77081 | 726 | [76821, 77340] |
| event-logs | toon | claude-api | 81174 | 814 | [80883, 81466] |
| event-logs | toon | llama-3.1 | 75809 | 751 | [75540, 76078] |
| event-logs | toon | mistral-7b | 96429 | 897 | [96108, 96749] |
| event-logs | toon | qwen-2.5 | 90871 | 794 | [90587, 91156] |
| event-logs | toon | gemma-2 | 93016 | 742 | [92751, 93282] |
| event-logs | toon | phi-3 | 97761 | 798 | [97476, 98047] |
| event-logs | yaml | gpt-o200k | 63241 | 1064 | [62860, 63621] |
| event-logs | yaml | claude-api | 65630 | 972 | [65282, 65978] |
| event-logs | yaml | llama-3.1 | 62147 | 648 | [61915, 62379] |
| event-logs | yaml | mistral-7b | 78730 | 1110 | [78333, 79128] |
| event-logs | yaml | qwen-2.5 | 74828 | 1043 | [74455, 75202] |
| event-logs | yaml | gemma-2 | 75396 | 952 | [75055, 75737] |
| event-logs | yaml | phi-3 | 79193 | 874 | [78881, 79506] |
| event-logs | xml | gpt-o200k | 102809 | 755 | [102539, 103079] |
| event-logs | xml | claude-api | 115676 | 1144 | [115267, 116085] |
| event-logs | xml | llama-3.1 | 99752 | 1044 | [99378, 100126] |
| event-logs | xml | mistral-7b | 130785 | 768 | [130510, 131060] |
| event-logs | xml | qwen-2.5 | 114815 | 857 | [114508, 115122] |
| event-logs | xml | gemma-2 | 126208 | 1091 | [125818, 126598] |
| event-logs | xml | phi-3 | 131199 | 1093 | [130807, 131590] |
| huggingface-datasets | json-pretty | gpt-o200k | 35619 | 12225 | [31245, 39994] |
| huggingface-datasets | json-pretty | claude-api | 40730 | 13615 | [35858, 45602] |
| huggingface-datasets | json-pretty | llama-3.1 | 34479 | 10265 | [30806, 38152] |
| huggingface-datasets | json-pretty | mistral-7b | 51402 | 16300 | [45569, 57235] |
| huggingface-datasets | json-pretty | qwen-2.5 | 38854 | 11239 | [34832, 42876] |
| huggingface-datasets | json-pretty | gemma-2 | 44814 | 13053 | [40143, 49485] |
| huggingface-datasets | json-pretty | phi-3 | 42766 | 12134 | [38424, 47108] |
| huggingface-datasets | json-compact | gpt-o200k | 28937 | 8693 | [25826, 32048] |
| huggingface-datasets | json-compact | claude-api | 33957 | 8650 | [30862, 37052] |
| huggingface-datasets | json-compact | llama-3.1 | 26662 | 7204 | [24084, 29240] |
| huggingface-datasets | json-compact | mistral-7b | 36169 | 9372 | [32815, 39522] |
| huggingface-datasets | json-compact | qwen-2.5 | 31648 | 6998 | [29144, 34152] |
| huggingface-datasets | json-compact | gemma-2 | 32670 | 8974 | [29459, 35882] |
| huggingface-datasets | json-compact | phi-3 | 34133 | 8580 | [31063, 37204] |
| huggingface-datasets | toon | gpt-o200k | 29147 | 9072 | [25900, 32393] |
| huggingface-datasets | toon | claude-api | 35392 | 8137 | [32480, 38304] |
| huggingface-datasets | toon | llama-3.1 | 28165 | 7721 | [25402, 30928] |
| huggingface-datasets | toon | mistral-7b | 33461 | 9621 | [30019, 36904] |
| huggingface-datasets | toon | qwen-2.5 | 33635 | 9383 | [30277, 36993] |
| huggingface-datasets | toon | gemma-2 | 33288 | 6870 | [30829, 35746] |
| huggingface-datasets | toon | phi-3 | 36121 | 8703 | [33007, 39235] |
| huggingface-datasets | yaml | gpt-o200k | 27637 | 8041 | [24759, 30514] |
| huggingface-datasets | yaml | claude-api | 29335 | 7937 | [26495, 32175] |
| huggingface-datasets | yaml | llama-3.1 | 29524 | 9673 | [26062, 32985] |
| huggingface-datasets | yaml | mistral-7b | 35455 | 7763 | [32677, 38233] |
| huggingface-datasets | yaml | qwen-2.5 | 31899 | 9363 | [28548, 35250] |
| huggingface-datasets | yaml | gemma-2 | 30503 | 8038 | [27627, 33380] |
| huggingface-datasets | yaml | phi-3 | 33429 | 8098 | [30531, 36327] |
| huggingface-datasets | xml | gpt-o200k | 50743 | 19167 | [43884, 57602] |
| huggingface-datasets | xml | claude-api | 55936 | 23408 | [47559, 64312] |
| huggingface-datasets | xml | llama-3.1 | 45126 | 14006 | [40115, 50138] |
| huggingface-datasets | xml | mistral-7b | 59222 | 23501 | [50812, 67631] |
| huggingface-datasets | xml | qwen-2.5 | 44560 | 12821 | [39972, 49148] |
| huggingface-datasets | xml | gemma-2 | 55730 | 24587 | [46932, 64528] |
| huggingface-datasets | xml | phi-3 | 62403 | 20090 | [55214, 69592] |
| npm-packages | json-pretty | gpt-o200k | 22080 | 728 | [21819, 22341] |
| npm-packages | json-pretty | claude-api | 27192 | 929 | [26860, 27525] |
| npm-packages | json-pretty | llama-3.1 | 22128 | 733 | [21866, 22391] |
| npm-packages | json-pretty | mistral-7b | 29958 | 596 | [29745, 30172] |
| npm-packages | json-pretty | qwen-2.5 | 24543 | 748 | [24275, 24811] |
| npm-packages | json-pretty | gemma-2 | 28152 | 1221 | [27716, 28589] |
| npm-packages | json-pretty | phi-3 | 30485 | 991 | [30130, 30839] |
| npm-packages | json-compact | gpt-o200k | 14914 | 447 | [14754, 15074] |
| npm-packages | json-compact | claude-api | 17464 | 614 | [17245, 17684] |
| npm-packages | json-compact | llama-3.1 | 14585 | 414 | [14437, 14733] |
| npm-packages | json-compact | mistral-7b | 20292 | 514 | [20108, 20476] |
| npm-packages | json-compact | qwen-2.5 | 16826 | 590 | [16615, 17038] |
| npm-packages | json-compact | gemma-2 | 18149 | 529 | [17959, 18338] |
| npm-packages | json-compact | phi-3 | 20125 | 549 | [19929, 20322] |
| npm-packages | toon | gpt-o200k | 16747 | 402 | [16603, 16890] |
| npm-packages | toon | claude-api | 19459 | 390 | [19320, 19599] |
| npm-packages | toon | llama-3.1 | 16687 | 406 | [16542, 16832] |
| npm-packages | toon | mistral-7b | 21979 | 456 | [21816, 22142] |
| npm-packages | toon | qwen-2.5 | 18866 | 328 | [18749, 18984] |
| npm-packages | toon | gemma-2 | 20923 | 440 | [20766, 21080] |
| npm-packages | toon | phi-3 | 22102 | 425 | [21950, 22254] |
| npm-packages | yaml | gpt-o200k | 13767 | 928 | [13435, 14099] |
| npm-packages | yaml | claude-api | 15966 | 939 | [15629, 16302] |
| npm-packages | yaml | llama-3.1 | 14101 | 862 | [13792, 14409] |
| npm-packages | yaml | mistral-7b | 17913 | 1052 | [17536, 18289] |
| npm-packages | yaml | qwen-2.5 | 15563 | 1124 | [15161, 15965] |
| npm-packages | yaml | gemma-2 | 16748 | 912 | [16421, 17074] |
| npm-packages | yaml | phi-3 | 17632 | 974 | [17284, 17981] |
| npm-packages | xml | gpt-o200k | 25608 | 870 | [25296, 25919] |
| npm-packages | xml | claude-api | 30465 | 924 | [30135, 30796] |
| npm-packages | xml | llama-3.1 | 25429 | 707 | [25176, 25681] |
| npm-packages | xml | mistral-7b | 34625 | 1232 | [34184, 35066] |
| npm-packages | xml | qwen-2.5 | 27635 | 845 | [27332, 27937] |
| npm-packages | xml | gemma-2 | 31616 | 1099 | [31223, 32009] |
| npm-packages | xml | phi-3 | 34464 | 1103 | [34069, 34858] |
| countries | json-pretty | gpt-o200k | 21525 | 472 | [21356, 21694] |
| countries | json-pretty | claude-api | 25699 | 621 | [25477, 25922] |
| countries | json-pretty | llama-3.1 | 22032 | 559 | [21832, 22232] |
| countries | json-pretty | mistral-7b | 27301 | 591 | [27090, 27513] |
| countries | json-pretty | qwen-2.5 | 21992 | 696 | [21743, 22241] |
| countries | json-pretty | gemma-2 | 24262 | 616 | [24041, 24482] |
| countries | json-pretty | phi-3 | 27058 | 600 | [26844, 27273] |
| countries | json-compact | gpt-o200k | 15262 | 434 | [15107, 15417] |
| countries | json-compact | claude-api | 18081 | 522 | [17894, 18267] |
| countries | json-compact | llama-3.1 | 15973 | 417 | [15824, 16123] |
| countries | json-compact | mistral-7b | 19690 | 414 | [19542, 19838] |
| countries | json-compact | qwen-2.5 | 16011 | 464 | [15845, 16177] |
| countries | json-compact | gemma-2 | 15871 | 429 | [15718, 16025] |
| countries | json-compact | phi-3 | 18714 | 587 | [18504, 18925] |
| countries | toon | gpt-o200k | 16604 | 442 | [16446, 16762] |
| countries | toon | claude-api | 19767 | 531 | [19577, 19957] |
| countries | toon | llama-3.1 | 17434 | 490 | [17258, 17609] |
| countries | toon | mistral-7b | 20900 | 395 | [20759, 21041] |
| countries | toon | qwen-2.5 | 17514 | 439 | [17357, 17671] |
| countries | toon | gemma-2 | 18286 | 386 | [18148, 18424] |
| countries | toon | phi-3 | 20698 | 688 | [20452, 20944] |
| countries | yaml | gpt-o200k | 13565 | 495 | [13388, 13742] |
| countries | yaml | claude-api | 16032 | 630 | [15806, 16257] |
| countries | yaml | llama-3.1 | 14125 | 750 | [13856, 14393] |
| countries | yaml | mistral-7b | 16709 | 816 | [16417, 17001] |
| countries | yaml | qwen-2.5 | 14235 | 660 | [13999, 14471] |
| countries | yaml | gemma-2 | 14765 | 808 | [14476, 15054] |
| countries | yaml | phi-3 | 16488 | 823 | [16193, 16782] |
| countries | xml | gpt-o200k | 23125 | 526 | [22937, 23313] |
| countries | xml | claude-api | 28027 | 833 | [27729, 28325] |
| countries | xml | llama-3.1 | 23828 | 511 | [23645, 24011] |
| countries | xml | mistral-7b | 30087 | 730 | [29826, 30348] |
| countries | xml | qwen-2.5 | 23643 | 561 | [23442, 23844] |
| countries | xml | gemma-2 | 26362 | 571 | [26157, 26566] |
| countries | xml | phi-3 | 29674 | 793 | [29390, 29958] |

## Key Findings

- TOON token efficiency is consistent across all 7 tokenizers
- Bootstrap analysis confirms results are stable across random samples (low std)
- Gains are strongest on uniform/tabular datasets (55-61% reduction vs JSON-pretty)
- Nested structures favor JSON-compact over TOON