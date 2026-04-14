import { Algorithm } from "@/lib/types";

const dft: Algorithm = {
  slug: "dft",
  name: "Discrete Fourier Transform",
  category: "signal-processing",
  description:
    "Convert a time-domain signal into its frequency components, the foundation of spectral analysis, audio processing, and image compression.",
  timeComplexity: { best: "O(N²)", average: "O(N²)", worst: "O(N²)" },
  spaceComplexity: "O(N)",
  explanation: `The Discrete Fourier Transform (DFT) converts a sequence of N complex (or real) numbers from the time domain into the frequency domain. Given a signal sampled at N equally-spaced points, the DFT reveals the amplitude and phase of the sinusoidal components that make up that signal. It is the discrete analog of the continuous Fourier Transform, one of the most important mathematical tools in science and engineering.

The DFT is defined as: X[k] = Σ(n=0 to N-1) x[n] · e^(-i·2π·k·n/N) for k = 0, 1, ..., N-1. Each output X[k] represents the contribution of frequency k/N cycles per sample to the input signal. The magnitude |X[k]| gives the amplitude of that frequency component, and the phase angle gives its phase shift. Computing the DFT naively requires N multiplications for each of the N output values, giving O(N²) time.

The Fast Fourier Transform (FFT), discovered by Cooley and Tukey in 1965 (though anticipated by Gauss around 1805), computes the DFT in O(N log N) time by exploiting symmetry and periodicity properties of the complex exponentials. The FFT recursively breaks the N-point DFT into two N/2-point DFTs, combining them with "twiddle factors." This dramatic speedup — from hours to seconds for N=10^6 — made practical spectral analysis possible and is considered one of the most important algorithms of the 20th century.

The DFT and FFT are foundational to digital signal processing. Audio applications include music production (equalizers, effects), speech recognition, noise cancellation, and audio compression (MP3 uses a modified DFT). Image processing uses the 2D DFT for JPEG compression, filtering, and edge detection. Telecommunications use it for OFDM modulation (WiFi, 4G/5G). Scientific applications span from astronomy (radio telescope imaging) to medical imaging (MRI reconstruction).

Understanding the DFT involves key concepts: the Nyquist theorem (sampling rate must be at least twice the highest frequency), spectral leakage (artifacts from finite-length signals), windowing functions (to reduce leakage), and the relationship between time and frequency resolution (the uncertainty principle). The DFT is also deeply connected to polynomial multiplication, number theory, and convolution.`,
  pseudocode: `// Naive DFT - O(N²)
procedure DFT(x)
    N = length(x)
    X = array of N complex numbers

    for k = 0 to N - 1 do
        X[k] = 0
        for n = 0 to N - 1 do
            angle = -2π · k · n / N
            X[k] = X[k] + x[n] · (cos(angle) + i·sin(angle))
        end for
    end for

    return X
end procedure

// Inverse DFT
procedure IDFT(X)
    N = length(X)
    x = array of N complex numbers

    for n = 0 to N - 1 do
        x[n] = 0
        for k = 0 to N - 1 do
            angle = 2π · k · n / N
            x[n] = x[n] + X[k] · (cos(angle) + i·sin(angle))
        end for
        x[n] = x[n] / N
    end for

    return x
end procedure

// FFT (Cooley-Tukey) - O(N log N)
procedure FFT(x)
    N = length(x)
    if N == 1 then return x

    even = FFT(x[0], x[2], ..., x[N-2])
    odd  = FFT(x[1], x[3], ..., x[N-1])

    for k = 0 to N/2 - 1 do
        t = e^(-i·2π·k/N) · odd[k]
        X[k]       = even[k] + t
        X[k + N/2] = even[k] - t
    end for

    return X
end procedure`,
};

export default dft;
