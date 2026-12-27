<p align="center"><img src="resim/sarki-en-1120.webp" width="840" alt="Shayra with a song open: six coloured channels flowing out of one white stream"></p>

# Shayra

[Türkçe](README.tr.md) · [العربية](README.ar.md) · [Website](https://bluestygian.github.io/shayra/)

Shayra is a Mac app that splits music into six channels: vocals, drums, bass, guitar, piano and everything else. It does this live, with whatever is playing in Apple Music, Spotify or your browser, and also with song files. Everything runs on your Mac.

## Download

**[Shayra.dmg](https://github.com/bluestygian/shayra/releases/latest/download/Shayra.dmg)** (55 MB). You need a Mac with Apple silicon (M1 or later) and macOS 15 or later.

1. Open the file and drag Shayra to **Applications**.
2. Open Shayra. Your Mac says it could not verify the app; click **Done**. Then go to System Settings, **Privacy & Security**, scroll down and click **Open Anyway**. You only do this once. The warning appears because Shayra is not in Apple's paid developer programme.
3. Shayra downloads its separation models (278 MB) when it first opens. When you first start a live separation, your Mac asks to let Shayra record audio. Allow it.

## What it does

- **Live.** Choose the source and start. The app you chose goes quiet and its separated channels play instead. On a MacBook Air M5 the delay is 0.9 seconds with six channels; older chips such as the M1 can take a few seconds.
- **Songs.** Drop an MP3, M4A, WAV, AIFF or FLAC file on the window. Loop on the beat, change the speed, save your own mix, or take the six WAV files elsewhere.
- **Three languages.** Turkish, English and Arabic, with a right-to-left layout.

| Key | Action |
|---|---|
| Space | Start or stop live separation, play or pause a song |
| 1 to 6 | Mute a channel |
| ← → | Back or forward 5 seconds in a song |
| ⌘1, ⌘2 | Live, Songs |
| ⌘O, ⌘S | Add a song, save the mix |

## Privacy

What you listen to live is not recorded and never leaves your Mac. Shayra goes online for two things only: to download the models on first start, and to ask GitHub for a new version when you choose "Check for Updates". There is no account and no tracking.

## The models, and what you may use them for

Shayra contains no models. It downloads [demucs-mlx](https://huggingface.co/ssmall256/demucs-mlx), a conversion of [Demucs](https://github.com/adefossez/demucs) by Alexandre Défossez (Meta AI). The Demucs code is under the MIT licence, but its author writes that the licence of the trained models is not clear and that the six-channel one probably excludes commercial use. **Use Shayra for personal, non-commercial work only.** Separating a song does not give you any rights to it either.

Vocals, drums and bass usually come out clean. Guitar and piano are harder, and you may hear traces of other instruments in them.

## Where things are

- Separated songs: `~/Music/Shayra`
- Engine and models: `~/Library/Application Support/Shayra`

To remove Shayra completely, delete the app and these two folders.

## Terms

Shayra is free, but it is not open source. © 2026 bluestygian, all rights reserved; see the [terms of use](LICENSE.md). The open-source software inside the app keeps its own licences, listed in [THIRD-PARTY.md](THIRD-PARTY.md).

Apple Music and Spotify are trademarks of their owners. Shayra is not connected with either company.
