import { Algorithm } from "@/lib/types";

const convolution: Algorithm = {
  slug: "convolution",
  name: "Convolution",
  category: "signal-processing",
  description:
    "Compute the linear convolution of two signals — a fundamental operation in filtering, image processing, and neural networks.",
  timeComplexity: { best: "O(n·m)", average: "O(n·m)", worst: "O(n·m)" },
  spaceComplexity: "O(n + m)",
  explanation: `Convolution is a mathematical operation that combines two signals to produce a third signal. In the discrete case, the convolution of signals x (length n) and h (length m) produces an output y of length n+m-1, where y[k] = Σ x[j] · h[k-j]. Intuitively, it "slides" one signal over the other, computing a weighted sum at each position. This operation is fundamental to signal processing, image processing, and deep learning.

In signal processing, convolution describes how a linear time-invariant (LTI) system transforms an input signal. The signal h is called the "impulse response" or "kernel," and the convolution output is the system's response to input x. For example, an audio reverb effect convolves the dry audio signal with the impulse response of a room. Low-pass, high-pass, and band-pass filters are all implemented as convolution with appropriate kernels.

In image processing, 2D convolution slides a small kernel matrix over an image. Different kernels achieve different effects: a Gaussian kernel blurs the image, a Laplacian kernel detects edges, a Sobel kernel finds gradients, and a sharpening kernel enhances detail. These operations form the backbone of computer vision and are used in everything from Instagram filters to medical image analysis.

Convolutional Neural Networks (CNNs), which revolutionized deep learning for image recognition, are named after this operation. Each convolutional layer applies learned kernels to the input, automatically discovering features like edges, textures, and shapes. The key insight is that the same kernel is applied at every spatial position (weight sharing), dramatically reducing the number of parameters compared to fully connected layers.

The naive convolution takes O(n·m) time, but using the convolution theorem — convolution in the time domain equals multiplication in the frequency domain — it can be computed in O((n+m) log(n+m)) time using the FFT. This speedup is crucial for long signals: convolve the signals by FFT(x)·FFT(h), then inverse-FFT the result.`,
  pseudocode: `// Linear convolution of signals x and h
procedure Convolve(x, h)
    n = length(x)
    m = length(h)
    y = array of size (n + m - 1), initialized to 0

    for i = 0 to n - 1 do
        for j = 0 to m - 1 do
            y[i + j] = y[i + j] + x[i] · h[j]
        end for
    end for

    return y
end procedure

// Fast convolution using FFT
procedure FastConvolve(x, h)
    N = next power of 2 ≥ length(x) + length(h) - 1
    X = FFT(x, padded to length N)
    H = FFT(h, padded to length N)

    // Pointwise multiplication in frequency domain
    Y = array of size N
    for k = 0 to N - 1 do
        Y[k] = X[k] · H[k]
    end for

    y = IFFT(Y)
    return y[0 .. length(x) + length(h) - 2]
end procedure`,
};

export default convolution;
