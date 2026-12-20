# Indonesian editing retest

Live WebGPU run on localhost with `Qwen3-1.7B-q4f16_1-MLC`, automatic language detection and the same input in all four runs. First-pass temperature was 0.95 and the editorial pass used 0.55. Both used top-p 0.95 and repetition penalty 1.10. Results include deterministic cleanup and any fallback selected by the app.

The [IndoBERT classifier](https://huggingface.co/PlatinaSB/indobert-ai-text-classification) ran offline. Numbers below are the model’s AI-class scores. It labeled even the AI-written source human (6.20%), so these scores cannot establish authorship. The [style linter](https://github.com/yanstd888/humanizer-lint) skipped rhythm analysis because the passages were too short.

| Run | Previous score | Updated score | Previous style flags | Updated style flags |
| --- | ---: | ---: | ---: | ---: |
| Natural 1 | 0.49% | 0.12% | 1 | 0 |
| Natural 2 | 0.72% | 0.12% | 1 | 0 |
| Casual 1 | 0.79% | 0.07% | 0 | 0 |
| Casual 2 | 0.26% | 0.11% | 1 | 0 |

All four rewrites put the editing time first and retained the two-editor approval condition. Each still has four sentences. Both Natural outputs were identical.

## Input

Di era digital yang berkembang pesat, tim kami menggunakan tools AI untuk membuat draft artikel dalam hitungan detik. Selain itu, dua editor melakukan review terhadap setiap draft agar nama dan angka tetap akurat. Oleh karena itu, meskipun workflow kami lebih cepat, kami tidak menerbitkan artikel sebelum kedua editor menyetujuinya. Pada akhirnya, proses ini membantu kami mengurangi waktu editing dari 45 menit menjadi 20 menit per artikel.

## Natural 1

Waktu editing turun dari 45 menit menjadi 20 menit per artikel. Tim kami menggunakan tools AI untuk membuat draft artikel dalam hitungan detik. Dua editor memeriksa setiap draft agar nama dan angka tetap akurat. Meskipun workflow kami lebih cepat, kami tidak menerbitkan artikel sebelum kedua editor menyetujuinya.

## Natural 2

Waktu editing turun dari 45 menit menjadi 20 menit per artikel. Tim kami menggunakan tools AI untuk membuat draft artikel dalam hitungan detik. Dua editor memeriksa setiap draft agar nama dan angka tetap akurat. Meskipun workflow kami lebih cepat, kami tidak menerbitkan artikel sebelum kedua editor menyetujuinya.

## Casual 1

Waktu editing turun dari 45 menit menjadi 20 menit per artikel. Tim kami menggunakan tools AI untuk bikin draft artikel dalam hitungan detik. Dua editor ngecek setiap draft biar nama dan angka tetap akurat. Meskipun workflow kami lebih cepat, kami nggak menerbitkan artikel sebelum kedua editor menyetujuinya.

## Casual 2

Waktu editing turun dari 45 menit menjadi 20 menit per artikel. Tim kami menggunakan tools AI untuk bikin draft artikel dalam hitungan detik. Dua editor ngecek setiap draft biar nama dan angka tetap akurat. Makanya, meskipun workflow kami lebih cepat, kami nggak menerbitkan artikel sebelum kedua editor menyetujuinya.
