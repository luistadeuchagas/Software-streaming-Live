# Streaming Automation Software

Software de transmissão ao vivo para redes sociais, de Luis Tadeu.
Interface em `index.html`, empacotada com Electron para Windows x64.

## O que a interface tem

- Monitores Preview e Program (no ar), em layout compacto para tela 1728×860
- Cenas: compartilhar tela, webcam, tela + webcam, somente áudio e tela de espera
- Chaves de transmissão separadas para Facebook, Instagram e YouTube
- Marca d'água com posição escolhida na tela (9 posições, tamanho e transparência)
- Comentários das lives juntos abaixo do monitor no ar, identificados por rede,
  com um clique para colocar no ar como lower third (com o ícone da rede) e
  um clique para tirar
- Monitor de transmissão slim: taxa de upload, bitrate, ping/jitter, perda de
  pacotes, frames perdidos e bitrate adaptativo para oscilações de internet
- Modulação de áudio real do microfone ou de outra entrada conectada
  (LEDs E/D, dB, pico, porcentagem e aviso de saturação)

## Estado atual

Esta é a versão de interface/esboço interativo: a conexão com as redes,
os espectadores e o recebimento real de comentários ainda são simulados, e as
chaves digitadas ficam só na tela. A modulação de áudio já é medida de verdade
do microfone/entrada escolhida. A transmissão real (RTMP) e as APIs de
comentários do Facebook, Instagram e YouTube são a próxima etapa.

## Gerar o instalador Windows pelo GitHub Actions

Com o workflow `.github/workflows/build-windows.yml` no repositório, cada push
na branch `main` gera o instalador: abra a aba **Actions**, entre na execução
mais recente e baixe o artefato **instalador-windows**.

## Rodar no PC (Node.js 20)

```powershell
npm install
npm start      # abre o programa
npm run dist   # gera o instalador em dist/
```
