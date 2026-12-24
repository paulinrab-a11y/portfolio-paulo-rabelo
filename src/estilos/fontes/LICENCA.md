# Fontes

Subconjunto latino (cobre o português) de três famílias do Google Fonts, todas sob a SIL Open Font License 1.1 (https://openfontlicense.org), que permite usar, embutir e redistribuir em sites:

| Arquivo | Família | Autoria |
|---|---|---|
| `big-shoulders-latin.woff2` | Big Shoulders (variável, 800 a 900) | Patric King, Tyler Finck |
| `jetbrains-mono-latin.woff2` | JetBrains Mono (variável, 400 a 500) | JetBrains |
| `instrument-sans-latin.woff2` | Instrument Sans (variável, 400 a 600) | Instrument |
| `og-big-shoulders-black.ttf` | Big Shoulders 900, tirada do arquivo acima | Patric King, Tyler Finck |
| `og-noto-sans-sc.otf` | Noto Sans CJK SC Regular, só a pontuação e os 3.755 ideogramas mais comuns (GB2312 nível 1) | Adobe, Google |

Ficam no repositório para o build não depender da rede (o next/font/google falhava no CI do Linux).

Os arquivos `og-*` só entram no build, nas imagens de compartilhamento (`src/app/og`): o gerador não lê woff2 nem fonte variável. Nenhum navegador baixa.
