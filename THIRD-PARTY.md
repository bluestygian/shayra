# What is inside Shayra

The app contains the software below. The full licence texts are in the app: choose **Help > Licences**.

| Part | What for | Licence |
|---|---|---|
| [Python 3.12](https://www.python.org/) ([standalone build](https://github.com/astral-sh/python-build-standalone)) | Runs the separation engine | PSF licence; its own parts: OpenSSL (Apache 2.0), SQLite (public domain), Expat, libffi, bzip2, zlib, liblzma, mpdecimal, libedit, ncurses |
| [MLX](https://github.com/ml-explore/mlx) 0.32.5 | Computation on Apple chips | MIT |
| [demucs-mlx](https://github.com/ssmall256/demucs-mlx) 1.6.1 | Demucs written for MLX | MIT |
| [mlx-spectro](https://pypi.org/project/mlx-spectro/) 0.9.10 | Sound to frequencies and back | MIT |
| [mlx-audio-io](https://pypi.org/project/mlx-audio-io/) 1.3.24 | Reading sound files | MIT; contains [libsoxr](https://sourceforge.net/projects/soxr/) (LGPL 2.1 or later), [LAME](https://lame.sourceforge.io/) (LGPL 2 or later), minimp3 (CC0), DLPack (Apache 2.0) |
| [NumPy](https://numpy.org/) 2.5.5 | Arrays | BSD 3-Clause and others |
| [tqdm](https://github.com/tqdm/tqdm) 4.70.2, [packaging](https://github.com/pypa/packaging) 26.4 | Small tools the engine needs | MPL 2.0 and MIT; Apache 2.0 or BSD |
| [Instrument Sans](https://github.com/Instrument/instrument-sans), [IBM Plex Sans Arabic](https://github.com/IBM/plex) | Typefaces | SIL Open Font License 1.1 |

LAME and libsoxr are under the LGPL. The source of LAME and everything needed to rebuild the module that contains it is in the [mlx-audio-io source package](https://pypi.org/project/mlx-audio-io/1.3.24/#files); the source of libsoxr is on its own page. Shayra unpacks both into `~/Library/Application Support/Shayra`, where you can replace them with your own builds.

## The separation models

The models are not part of the app or of this repository. On first start Shayra downloads two of them, `htdemucs` and `htdemucs_6s`, from [ssmall256/demucs-mlx](https://huggingface.co/ssmall256/demucs-mlx) and checks them against known checksums. They are conversions of the [Demucs](https://github.com/adefossez/demucs) models by Alexandre Défossez, Meta AI.

The page they are downloaded from is marked MIT. The author of Demucs says something else: the MIT licence covers the code, [not the trained models](https://github.com/facebookresearch/demucs/issues/327), which were published for research, and [the licence of the models is not clear](https://github.com/adefossez/demucs#license) because some of the training music may only be used for research. He adds that the six-channel model is probably limited to non-commercial use. That is why Shayra is free and asks you to use it only for non-commercial work.
